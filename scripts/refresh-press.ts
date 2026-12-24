// Revue de presse : lit des flux RSS publics et écrit src/data/press.json. Lancer : npm run press
// On ne garde que le titre, la date et le lien. Ni texte ni image : les sites sources ne l'autorisent pas.
// Un flux en panne garde ses anciens articles : le site se construit toujours.
import { readFileSync, writeFileSync } from 'node:fs';

type Topic = 'markets' | 'economy' | 'tech';
interface PressItem { topic: Topic; title: string; url: string; date: string; source: string; language: 'fr' | 'en' }
interface Feed { url: string; host: string; source: string; language: 'fr' | 'en'; topicOf: (categories: string[]) => Topic | undefined }

const FILE = new URL('../src/data/press.json', import.meta.url);
const PER_TOPIC = 4;
const MAX_AGE_DAYS = 45;

// Tribunes, vidéos, nominations et politique sont écartées : la rubrique reste économique.
const has = (categories: string[], ...names: string[]): boolean => names.some((name) => categories.includes(name));
const financeTopic = (categories: string[]): Topic | undefined => {
  if (has(categories, 'Contributions', 'Contribution', 'Leaders', 'Managers', 'Financial Afrik TV')) return undefined;
  if (has(categories, 'Bourses et Marchés', 'Stock Exchanges')) return 'markets';
  return has(categories, 'Finance', 'Private Equity', 'Institutions internationales', 'Fintech & Telecom') ? 'economy' : undefined;
};
const feeds: Feed[] = [
  { url: 'https://www.financialafrik.com/feed/', host: 'www.financialafrik.com', source: 'Financial Afrik', language: 'fr', topicOf: financeTopic },
  { url: 'https://www.financialafrik.com/en/feed/', host: 'www.financialafrik.com', source: 'Financial Afrik', language: 'en', topicOf: financeTopic },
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
      const topic = feed.topicOf(categories);
      const title = tag(item, 'title');
      const date = new Date(tag(item, 'pubDate'));
      const url = URL.parse(tag(item, 'link'));
      if (!topic || !title || title.length > 200 || Number.isNaN(date.valueOf()) || url?.protocol !== 'https:' || url.host !== feed.host) continue;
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
      const count = counts.get(group) ?? 0;
      if (item.date < oldest || seen.has(id) || count >= PER_TOPIC) return false;
      seen.add(id);
      counts.set(group, count + 1);
      return true;
    });
  writeFileSync(FILE, `${JSON.stringify({ updated: new Date().toISOString().slice(0, 10), items }, null, 2)}\n`);
  console.log(`press.json : ${items.length} articles.`);
}
