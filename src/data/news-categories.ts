// Catégories des actualités, dans l'ordre d'affichage. Libellés : clés news.category.* de src/i18n/.
// Une catégorie sans article n'apparaît pas sur le site.
export const newsCategories = ['group', 'finance', 'world', 'tech', 'impact'] as const;
/** Rubriques de la revue de presse (press.json) et catégorie où chacune s'affiche. */
export const pressTopics = [
  { id: 'brvm', category: 'finance' },
  { id: 'markets', category: 'finance' },
  { id: 'economy', category: 'world' },
  { id: 'tech', category: 'tech' },
] as const;

export type NewsCategory = (typeof newsCategories)[number];
