// llms.txt (llmstxt.org) généré au build : uniquement les pages prêtes et les actualités publiées.
// Les textes viennent du dictionnaire i18n et des contenus ; rien n'est écrit ici à la main.
import type { APIRoute } from 'astro';
import { languages, localizedUrl, useTranslations, type Lang, type TranslationKey } from '../i18n/utils';
import { isReady, pageLinks } from '../i18n/nav';
import { getNews, entrySlug } from '../utils/content';
import { pageContent, type ContentPage } from '../data/page-content';
import { SITE_NAME } from '../utils/site';

// Une ligne par lien : espaces normalisés, crochets du titre neutralisés (le Markdown ne casse pas).
const oneLine = (text: string): string => text.replace(/\s+/g, ' ').trim();
const link = (title: string, url: string, description: string) =>
  `- [${oneLine(title).replace(/[[\]]/g, '')}](${url}): ${oneLine(description)}`;

async function sectionsFor(lang: Lang): Promise<string[]> {
  const t = useTranslations(lang);
  const name = t(lang === 'fr' ? 'a11y.langFr' : 'a11y.langEn');
  const pages = pageLinks
    .filter((page) => page.ready)
    .map((page) => link(t(page.label), localizedUrl(lang, page.path), t(`${page.label.replace('nav.', '')}.description` as TranslationKey)));
  const blocks = [`## ${name}: pages\n\n${pages.join('\n')}`];

  // Questions et réponses visibles sur les pages : réponses courtes, faciles à citer.
  const faq = (Object.keys(pageContent) as ContentPage[]).flatMap((page) => pageContent[page][lang].faq);
  blocks.push(`## ${name}: ${t('faq.title')}\n\n${faq.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n')}`);

  // `!draft` explicite : en dev, les brouillons ne doivent pas entrer dans le fichier.
  const news = isReady('news/') ? (await getNews(lang)).filter((entry) => !entry.data.draft) : [];
  if (news.length > 0) {
    const lines = news.map((entry) => link(entry.data.title, localizedUrl(lang, `news/${entrySlug(entry.id)}/`), entry.data.description));
    blocks.push(`## ${name}: ${t('nav.news')}\n\n${lines.join('\n')}`);
  }
  return blocks;
}

export const GET: APIRoute = async () => {
  const summary = languages.map((lang) => `> ${useTranslations(lang)('site.description')}`);
  const blocks = (await Promise.all(languages.map(sectionsFor))).flat();
  const body = [`# ${SITE_NAME}`, summary.join('\n>\n'), ...blocks].join('\n\n') + '\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
