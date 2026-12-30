// Données structurées (JSON-LD) : fonctions pures, aucune donnée inventée.
// Tout vient de `site.ts`, du dictionnaire i18n ou du contenu publié de la page.
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { defaultLang, languages, localizedUrl, useTranslations, type Lang } from '../i18n/utils';
import { SITE_NAME, contact, founder, postalAddress } from './site';

import portrait from '../assets/images/profile/wesley-domingo-fondateur-dmg-corporate.jpg';
import { pageContent, type ContentPage } from '../data/page-content';

export interface Crumb {
  name: string;
  /** Chemin sous /{lang}/ ('' = accueil). */
  path: string;
}

type JsonLdNode = Record<string, unknown>;

/** Racine du site avec la base (https://…/), slash final compris. */
const siteRoot = (): string => new URL(import.meta.env.BASE_URL, import.meta.env.SITE).href;

export const ORGANIZATION_ID = `${siteRoot()}#organization`;
export const websiteId = (lang: Lang): string => `${siteRoot()}#website-${lang}`;

/** URL absolue d'un fichier du site (image, etc.) à partir d'un chemin qui inclut déjà la base. */
export const absoluteUrl = (src: string): string => new URL(src, import.meta.env.SITE).href;

/** Sérialisation sûre dans une balise <script> : `<` devient < (évite la fermeture de la balise). */
export const toJsonLd = (data: unknown): string => JSON.stringify(data).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

const isoDate = (date: Date): string => date.toISOString().slice(0, 10);

/** La holding : nom, adresse du site, logo et description. Ni forme juridique, ni date : pas encore décidées. */
export function organizationNode(): JsonLdNode {
  // Même nœud sur toutes les pages : aucune valeur ne dépend de la langue de la page.
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: siteRoot(),
    logo: { '@type': 'ImageObject', url: absoluteUrl(`${import.meta.env.BASE_URL}icons/icon-512.png`), width: 512, height: 512 },
    description: useTranslations(defaultLang)('site.description'),
    address: { '@type': 'PostalAddress', ...postalAddress },
    ...(contact.whatsapp && {
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: `+${contact.whatsapp}`, availableLanguage: [...languages] },
    }),
    founder: { '@type': 'Person', name: founder.name, url: founder.portfolio, image: absoluteUrl(portrait.src), sameAs: [founder.linkedin, founder.github] },
  };
}

export function websiteNode(lang: Lang): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': websiteId(lang),
    name: SITE_NAME,
    url: localizedUrl(lang),
    inLanguage: lang,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

/** Page d'entrée (racine du domaine) : nom du site pour les moteurs, rattaché à la holding. */
export function rootSiteNode(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': `${siteRoot()}#website`,
    name: SITE_NAME,
    url: siteRoot(),
    inLanguage: [...languages],
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function breadcrumbNode(lang: Lang, crumbs: Crumb[]): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: localizedUrl(lang, crumb.path),
    })),
  };
}

/** Questions fréquentes visibles sur la page ; tableau vide si la page n'en a pas. */
export function faqNodes(lang: Lang, page: ContentPage): JsonLdNode[] {
  const { faq } = pageContent[page][lang];
  if (faq.length === 0) return [];
  return [{
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faq.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  }];
}

interface PageFields {
  lang: Lang;
  path: string;
  title: string;
  description: string;
  date: Date;
  updated?: Date;
  tags: string[];
  imageUrl?: string;
}

export function newsArticleNode(page: PageFields): JsonLdNode {
  const url = localizedUrl(page.lang, page.path);
  return {
    '@type': 'NewsArticle',
    '@id': `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: page.title,
    description: page.description,
    datePublished: isoDate(page.date),
    dateModified: isoDate(page.updated ?? page.date),
    inLanguage: page.lang,
    ...(page.tags.length > 0 && { keywords: page.tags.join(', ') }),
    ...(page.imageUrl && { image: page.imageUrl }),
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
  };
}

/** Image d'aperçu (JPG 1200x630) d'une entrée de contenu ; absente tant que le contenu n'a pas d'image avec texte alternatif. */
export async function ogImageFor(image: ImageMetadata | undefined, alt: string | undefined): Promise<{ url: string; alt: string } | undefined> {
  // Les réseaux sociaux n'affichent pas les SVG : ces illustrations gardent l'aperçu par défaut.
  if (!image || !alt || image.format === 'svg') return undefined;
  const photo = await getImage({ src: image, width: 1200, height: 630, fit: 'cover', format: 'jpg' });
  return { url: absoluteUrl(photo.src), alt };
}

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

/** Retire le nom du site d'un titre quand il le ferait couper dans les résultats. */
export function fitTitle(title: string): string {
  const suffix = ` | ${SITE_NAME}`;
  return title.length > TITLE_MAX && title.endsWith(suffix) ? title.slice(0, -suffix.length) : title;
}

/** Description courte : coupée à un mot entier. */
export function fitDescription(description: string): string {
  if (description.length <= DESCRIPTION_MAX) return description;
  const cut = description.slice(0, DESCRIPTION_MAX - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[ ,;:]+$/, '')}…`;
}
