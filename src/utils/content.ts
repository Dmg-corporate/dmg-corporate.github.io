import { getCollection, type CollectionEntry } from 'astro:content';
import { languages, type Lang } from '../i18n/utils';
import { newsCategories, pressTopics, type NewsCategory } from '../data/news-categories';
import press from '../data/press.json';

export type NewsEntry = CollectionEntry<'news'>;

/** `en/mon-article` -> `mon-article` : le dossier de langue ne fait pas partie de l'URL. */
export const entrySlug = (id: string): string => id.replace(/^(en|fr)\//, '');

const isVisible = (draft: boolean): boolean => import.meta.env.DEV || !draft;

/** Actualités publiées d'une langue, la plus récente d'abord. Les brouillons ne sont visibles qu'en dev. */
export async function getNews(lang: Lang): Promise<NewsEntry[]> {
  const entries = await getCollection('news', ({ data }) => data.language === lang && isVisible(data.draft));
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** `getStaticPaths` commun aux pages d'actualité des deux langues. */
export async function newsStaticPaths(lang: Lang) {
  return (await getNews(lang)).map((entry) => ({ params: { slug: entrySlug(entry.id) }, props: { entry } }));
}

/** Catégories qui ont au moins un article ou un titre de presse. */
export async function usedCategories(lang: Lang): Promise<NewsCategory[]> {
  const entries = await getNews(lang);
  const topics = new Set(press.items.map((item) => item.topic));
  return newsCategories.filter((category) => entries.some((entry) => entry.data.category === category) || pressTopics.some((topic) => topic.category === category && topics.has(topic.id)));
}

/** `getStaticPaths` des pages de catégorie. */
export async function categoryStaticPaths(lang: Lang) {
  return (await usedCategories(lang)).map((category) => ({ params: { category }, props: { category } }));
}

/**
 * Pour chaque langue, le chemin (sous /{lang}/) de la version qui porte la même
 * `translationKey` et qui est visible. Une langue absente n'a pas de hreflang.
 */
export async function getAlternates(entry: NewsEntry): Promise<Partial<Record<Lang, string>>> {
  const siblings = await getCollection('news', ({ data }) => data.translationKey === entry.data.translationKey && isVisible(data.draft));
  const alternates: Partial<Record<Lang, string>> = {};
  for (const lang of languages) {
    const match = siblings.find((sibling) => sibling.data.language === lang);
    if (match) alternates[lang] = `news/${entrySlug(match.id)}/`;
  }
  return alternates;
}
