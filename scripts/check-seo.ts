// Contrôle SEO du site construit (dist/). Lancer après npm run build : npm run seo
// Vérifie chaque page : titre, description, canonical, hreflang réciproque, h1, ordre des titres, textes alternatifs,
// Open Graph, JSON-LD, liens et ancres internes ; puis sitemap, robots.txt et llms.txt.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(import.meta.dirname, '../dist');
const files = (readdirSync(DIST, { recursive: true }) as string[]).filter((file) => file.endsWith('.html'));
const decode = (text: string): string => text.replace(/&#39;|&apos;/g, "'").replace(/&quot;|&#34;/g, '"').replace(/&amp;|&#38;/g, '&');
const attrs = (tag: string): Record<string, string> =>
  Object.fromEntries([...tag.matchAll(/([\w:-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)].slice(1).map((m) => [m[1] ?? '', decode(m[2] ?? m[3] ?? m[4] ?? '')]));
const tags = (html: string, name: string): Record<string, string>[] => [...html.matchAll(new RegExp(`<${name}\\b(?:"[^"]*"|'[^']*'|[^'">])*>`, 'g'))].map((m) => attrs(m[0]));

interface Page { path: string; html: string; noindex: boolean; title: string; description: string; canonical?: string; hreflang: Record<string, string>; ids: Set<string> }
const problems: string[] = [];
const report = (path: string, text: string): void => void problems.push(`${path} : ${text}`);

const pages = new Map<string, Page>();
for (const file of files) {
  const html = readFileSync(join(DIST, file), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const path = `/${file.replaceAll('\\', '/').replace(/index\.html$/, '')}`;
  const meta = tags(html, 'meta');
  const links = tags(html, 'link');
  pages.set(path, {
    path,
    html,
    noindex: /noindex/.test(meta.find((m) => m.name === 'robots')?.content ?? ''),
    title: decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''),
    description: meta.find((m) => m.name === 'description')?.content ?? '',
    canonical: links.find((l) => l.rel === 'canonical')?.href,
    hreflang: Object.fromEntries(links.filter((l) => l.rel === 'alternate' && l.hreflang).map((l) => [l.hreflang ?? '', l.href ?? ''])),
    ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1] ?? ''))),
  });
}
const content = [...pages.values()].filter(({ path }) => /^\/(en|fr)\/(?!404)/.test(path));
const pathOf = (url: string): string => new URL(url).pathname;
const seenTitles = new Map<string, string>();
const seenDescriptions = new Map<string, string>();
let images = 0;
let links = 0;

for (const page of content) {
  const { path, html, title, description, canonical, hreflang, noindex } = page;
  if (title.length < 15 || title.length > 65) report(path, `titre de ${title.length} caractères`);
  if (description.length < 70 || description.length > 160) report(path, `description de ${description.length} caractères`);
  for (const [seen, value, name] of [[seenTitles, title, 'titre'], [seenDescriptions, description, 'description']] as const) {
    if (seen.has(value)) report(path, `${name} identique à ${seen.get(value)}`);
    seen.set(value, path);
  }
  if (tags(html, 'html')[0]?.lang !== path.slice(1, 3)) report(path, 'attribut lang incorrect');
  // Une page noindex (catégorie) n'a volontairement ni canonical ni hreflang.
  if (!noindex && (!canonical || pathOf(canonical) !== path)) report(path, `canonical ${canonical ?? 'absent'}`);
  for (const lang of noindex ? [] : ['en', 'fr']) {
    const target = hreflang[lang];
    if (!target) report(path, `hreflang ${lang} absent`);
    else if (pages.get(pathOf(target))?.hreflang[path.slice(1, 3)] !== canonical) report(path, `hreflang ${lang} non réciproque`);
  }
  const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  if (levels.filter((level) => level === 1).length !== 1) report(path, 'il faut un seul h1');
  levels.forEach((level, index) => { if (index > 0 && level > (levels[index - 1] ?? 0) + 1) report(path, `saut de titre h${levels[index - 1]} vers h${level}`); });
  for (const image of tags(html, 'img')) {
    images += 1;
    if (image.alt === undefined) report(path, `image sans alt : ${image.src}`);
    if (!image.width || !image.height) report(path, `image sans dimensions : ${image.src}`);
    if (image.src?.startsWith('/') && !existsSync(join(DIST, decodeURI(image.src)))) report(path, `image introuvable : ${image.src}`);
  }
  const meta = tags(html, 'meta');
  for (const property of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type', 'og:locale']) if (!meta.find((m) => m.property === property)?.content) report(path, `${property} absent`);
  if (!meta.find((m) => m.name === 'twitter:card')) report(path, 'twitter:card absent');
  const og = meta.find((m) => m.property === 'og:image')?.content;
  if (og && !existsSync(join(DIST, pathOf(og)))) report(path, `image de partage introuvable : ${og}`);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1] ?? '');
  if (schemas.length === 0 && !noindex) report(path, 'données structurées absentes');
  for (const schema of schemas) try { JSON.parse(schema); } catch { report(path, 'données structurées illisibles'); }
  for (const { href } of tags(html, 'a')) {
    if (!href || !/^[/#]/.test(href)) continue;
    links += 1;
    const [target = '', hash] = href.split('#');
    const found = target === '' ? page : pages.get(target);
    if (!found && !existsSync(join(DIST, target))) report(path, `lien cassé : ${href}`);
    if (hash && found && !found.ids.has(decodeURIComponent(hash))) report(path, `ancre absente : ${href}`);
  }
}

const sitemap = readdirSync(DIST).filter((file) => /^sitemap-\d+\.xml$/.test(file)).flatMap((file) => [...readFileSync(join(DIST, file), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => pathOf(m[1] ?? '')));
for (const { path, noindex } of content) if (noindex === sitemap.includes(path)) report(path, noindex ? 'noindex mais présent dans le sitemap' : 'absent du sitemap');
for (const file of ['robots.txt', 'llms.txt', 'sitemap-index.xml']) if (!existsSync(join(DIST, file))) report(file, 'absent');
if (!/^Sitemap: https:/m.test(readFileSync(join(DIST, 'robots.txt'), 'utf8'))) report('robots.txt', 'lien vers le sitemap absent');

console.log(`${content.length} pages, ${sitemap.length} dans le sitemap, ${images} images, ${links} liens internes.`);
console.log(problems.length ? `${problems.length} point(s) à corriger :\n- ${problems.join('\n- ')}` : 'Aucun problème.');
process.exitCode = problems.length ? 1 : 0;
