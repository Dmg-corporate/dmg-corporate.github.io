// Revue de presse : lit des flux RSS publics et écrit src/data/press.json. Lancer : npm run press
// On ne garde que le titre, la date et le lien. Ni texte ni image : les sites sources ne l'autorisent pas.
// Un flux en panne garde ses anciens articles : le site se construit toujours.
import { readFileSync, writeFileSync } from 'node:fs';

type Topic = 'brvm' | 'markets' | 'economy' | 'tech';
interface PressItem { topic: Topic; title: string; url: string; date: string; source: string; language: 'fr' | 'en' }
interface Feed { url: string; host: string; source: string; language: 'fr' | 'en'; topicOf: (categories: string[], title: string) => Topic | undefined }

const FILE = new URL('../src/data/press.json', import.meta.url);
const PER_TOPIC = 8;
const PER_SOURCE = 3; // par rubrique, pour varier les sources
const MAX_AGE_DAYS = 45;

// Tribunes, publicités, nominations et politique sont écartées : la rubrique reste économique.
const has = (categories: string[], ...names: string[]): boolean => names.some((name) => categories.includes(name));
const regional = (title: string, categories: string[] = []): boolean => /\b(BRVM|UEMOA|UMOA|WAEMU)\b/i.test([title, ...categories].join(' '));
const market = (title: string): boolean => /\b(bourses?|boursi\w+|actions|obligat\w+|stock exchange|stock market|bonds?|IPO)\b/i.test(title);
const byTitle = (title: string): Topic => (regional(title) ? 'brvm' : market(title) ? 'markets' : 'economy');

const financialAfrik = (categories: string[], title: string): Topic | undefined => {
  if (has(categories, 'Contributions', 'Contribution', 'Leaders', 'Managers')) return undefined;
  if (regional(title, categories)) return 'brvm';
  if (has(categories, 'Bourses et Marchés', 'Stock Exchanges')) return 'markets';
  return has(categories, 'Finance', 'Private Equity', 'Institutions internationales', 'Fintech & Telecom') ? 'economy' : undefined;
};
const only = (...names: string[]) => (categories: string[], title: string): Topic | undefined => (has(categories, ...names) ? byTitle(title) : undefined);
const financialAfrikFr = { host: 'www.financialafrik.com', source: 'Financial Afrik', language: 'fr', topicOf: financialAfrik } as const;
const feeds: Feed[] = [
  { url: 'https://www.brvm.org/fr/rss.xml', host: 'www.brvm.org', source: 'BRVM', language: 'fr', topicOf: () => 'brvm' },
  { url: 'https://www.financialafrik.com/tag/brvm/feed/', ...financialAfrikFr },
  { url: 'https://www.financialafrik.com/feed/', ...financialAfrikFr },
  { url: 'https://www.lejecos.com/xml/syndication.rss', host: 'www.lejecos.com', source: "Le Journal de l'Économie Sénégalaise", language: 'fr', topicOf: (_, title) => byTitle(title) },
  { url: 'https://leconomistedufaso.com/feed/', host: 'leconomistedufaso.com', source: "L'Économiste du Faso", language: 'fr', topicOf: only('Finances-Banques') },
  { url: 'https://lanouvelletribune.info/feed/', host: 'lanouvelletribune.info', source: 'La Nouvelle Tribune', language: 'fr', topicOf: only('Economie') },
  { url: 'https://www.financialafrik.com/en/feed/', host: 'www.financialafrik.com', source: 'Financial Afrik', language: 'en', topicOf: financialAfrik },
  { url: 'https://african.business/feed', host: 'african.business', source: 'African Business', language: 'en', topicOf: (categories, title) => (has(categories, 'Opinion', 'Partner Content') ? undefined : byTitle(title)) },
  { url: 'https://techcabal.com/feed/', host: 'techcabal.com', source: 'TechCabal', language: 'en', topicOf: (categories) => (has(categories, 'Opinion', 'Letter from the Editor', 'TC Jealousy List') ? undefined : 'tech') },
];

const named: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
const clean = (text: string): string =>
  text
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (all, dec, hex, name) => (dec ? String.fromCodePoint(Number(dec)) : hex ? String.fromCodePoint(parseInt(hex, 16)) : (named[name] ?? all)))
    .replace(/\s+/g, ' ')
    .trim();
const tag = (item: string, name: string): string => clean(item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? '');

async function read(feed: Feed): Promise<PressItem[]> {
  try {
    const response = await fetch(feed.url, { signal: AbortSignal.timeout(20_000) });
    if (!response.ok) throw new Error(`réponse ${response.status}`);
    const items: PressItem[] = [];
    for (const item of (await response.text()).split(/<item[ >]/).slice(1)) {
      const categories = [...item.matchAll(/<category[^>]*>([\s\S]*?)<\/category>/g)].map((match) => clean(match[1] ?? ''));
      const title = tag(item, 'title');
      const topic = feed.topicOf(categories, title);
      const date = new Date(tag(item, 'pubDate'));
      const url = URL.parse(tag(item, 'link'));
      if (!topic || !title || title.length > 200 || /^(\[Vid|Bulletin Officiel)/i.test(title) || Number.isNaN(date.valueOf()) || url?.protocol !== 'https:' || url.host !== feed.host) continue;
      items.push({ topic, title, url: url.href, date: date.toISOString().slice(0, 10), source: feed.source, language: feed.language });
    }
    console.log(`${feed.url} : ${items.length} article(s) retenu(s)`);
    return items;
  } catch (error) {
    console.warn(`${feed.url} : flux ignoré (${error instanceof Error ? error.message : error})`);
    return [];
  }
}

const previous = JSON.parse(readFileSync(FILE, 'utf8')) as { updated: string; items: PressItem[] };
const fresh = (await Promise.all(feeds.map(read))).flat();
if (fresh.length === 0) {
  console.warn('Aucun flux disponible : press.json reste inchangé.');
} else {
  const oldest = new Date(Date.now() - MAX_AGE_DAYS * 86_400_000).toISOString().slice(0, 10);
  const seen = new Set<string>();
  const counts = new Map<string, number>();
  const items = [...fresh, ...previous.items]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((item) => {
      const id = `${item.language} ${item.title.toLowerCase()}`;
      const group = `${item.language} ${item.topic}`;
      const fromSource = `${group} ${item.source}`;
      const count = counts.get(group) ?? 0;
      if (item.date < oldest || seen.has(id) || count >= PER_TOPIC || (counts.get(fromSource) ?? 0) >= PER_SOURCE) return false;
      seen.add(id);
      counts.set(group, count + 1);
      counts.set(fromSource, (counts.get(fromSource) ?? 0) + 1);
      return true;
    });
  writeFileSync(FILE, `${JSON.stringify({ updated: new Date().toISOString().slice(0, 10), items }, null, 2)}\n`);
  console.log(`press.json : ${items.length} articles.`);
}
