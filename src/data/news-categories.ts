// Catégories des actualités, dans l'ordre d'affichage. Libellés : clés news.category.* de src/i18n/.
// Une catégorie sans article n'apparaît pas sur le site.
export const newsCategories = ['group', 'finance', 'world', 'tech', 'impact'] as const;
export type NewsCategory = (typeof newsCategories)[number];
