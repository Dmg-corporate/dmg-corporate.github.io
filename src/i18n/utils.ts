import { getAbsoluteLocaleUrl, getRelativeLocaleUrl } from 'astro:i18n';
import en from './en.json';
import fr from './fr.json';

export const languages = ['en', 'fr'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'en';

export type TranslationKey = keyof typeof en;
const dictionaries: Record<Lang, Record<TranslationKey, string>> = { en, fr };

export function isLang(value: string | undefined): value is Lang {
  return languages.includes(value as Lang);
}

/** Langue d'une URL : premier segment après le `base` (ex. /fr/entities/ -> fr). */
export function getLangFromUrl(url: URL): Lang {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const segment = url.pathname.slice(base.length).split('/')[1];
  return isLang(segment) ? segment : defaultLang;
}

/** Chemin de la page sans préfixe de langue ni base (ex. /fr/entities/ -> entities/). */
export function getPathWithoutLang(url: URL): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const [, , ...rest] = url.pathname.slice(base.length).split('/');
  return rest.join('/');
}

/** Traduction avec repli sur l'anglais si une clé manque en français. */
export function useTranslations(lang: Lang) {
  return (key: TranslationKey): string => dictionaries[lang][key] ?? dictionaries[defaultLang][key];
}

/** Lien relatif (avec base) vers une page dans une langue. Ne jamais écrire /en/... à la main. */
export function localizedPath(lang: Lang, path = ''): string {
  return getRelativeLocaleUrl(lang, path);
}

/** URL absolue d'une page dans une langue (canonical, hreflang). */
export function localizedUrl(lang: Lang, path = ''): string {
  return getAbsoluteLocaleUrl(lang, path);
}
