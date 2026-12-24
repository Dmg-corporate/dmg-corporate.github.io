// Importé aussi par astro.config.mjs : pas d'autre import qu'un import de type.
import type { TranslationKey } from './utils';

export interface PageLink {
  /** Clé de traduction du libellé. */
  label: TranslationKey;
  /** Chemin sous /{lang}/ ('' = accueil). */
  path: string;
  /** Où afficher le lien ('sub' : page fille, atteinte depuis sa page mère). */
  area: 'main' | 'footer' | 'sub';
  /** false : lien non affiché, page en noindex et absente du sitemap. */
  ready: boolean;
}

// Pages PROVISOIRES, à confirmer.
export const pageLinks: PageLink[] = [
  { label: 'nav.home', path: '', area: 'main', ready: true },
  { label: 'nav.about', path: 'about/', area: 'main', ready: true },
  { label: 'nav.investments', path: 'investments/', area: 'main', ready: true },
  { label: 'nav.partners', path: 'partners/', area: 'main', ready: true },
  { label: 'nav.entities', path: 'entities/', area: 'main', ready: true },
  { label: 'nav.entityAi', path: 'entities/ai/', area: 'sub', ready: true },
  { label: 'nav.entityFondation', path: 'entities/foundation/', area: 'sub', ready: true },
  { label: 'nav.news', path: 'news/', area: 'main', ready: true },
  { label: 'nav.contact', path: 'contact/', area: 'main', ready: true },
  { label: 'nav.legal', path: 'legal/', area: 'footer', ready: true },
  { label: 'nav.privacy', path: 'privacy/', area: 'footer', ready: true },
];

export const isReady = (path: string): boolean =>
  pageLinks.some((link) => link.path === path && link.ready);
