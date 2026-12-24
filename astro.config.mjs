import { existsSync, readFileSync } from 'node:fs';
// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';
import { isReady } from './src/i18n/nav.ts';
import { SITE_URL, isPlaceholderDomain } from './src/utils/domain.ts';

// Site servi à la racine de son domaine (pas de préfixe). S'il passe un jour sous un préfixe,
// mettre BASE à '/nom' : tous les liens passent par ces valeurs.
const BASE = '';

// Garde-fou : le domaine provisoire (.example) ne doit pas partir en ligne dans les canonical et le sitemap.
if (isPlaceholderDomain) {
  if (process.env.GITHUB_ACTIONS) throw new Error('Domaine provisoire : renseigner SITE_URL dans src/utils/domain.ts avant de publier.');
  console.warn(`[domaine] ${SITE_URL} est provisoire : à remplacer dans src/utils/domain.ts.`);
}

// Point d'envoi du formulaire de contact (URL publique, jamais un secret) : seule origine externe
// autorisée par la CSP, et seulement pour `form-action` et `connect-src`. Vide = aucune origine ajoutée.
const publicEnv = loadEnv('production', process.cwd(), 'PUBLIC_');
const web3formsKey = process.env.PUBLIC_WEB3FORMS_KEY || publicEnv.PUBLIC_WEB3FORMS_KEY || '';
// Une clé Web3Forms suffit : l'adresse d'envoi est alors connue.
const formEndpoint = process.env.PUBLIC_FORM_ENDPOINT || publicEnv.PUBLIC_FORM_ENDPOINT || (web3formsKey ? 'https://api.web3forms.com/submit' : '');
let formOrigin = '';
if (formEndpoint) {
  try {
    const url = new URL(formEndpoint);
    if (url.protocol === 'https:') formOrigin = url.origin;
    else console.warn('[csp] PUBLIC_FORM_ENDPOINT doit être en https : origine ignorée.');
  } catch {
    console.warn("[csp] PUBLIC_FORM_ENDPOINT n'est pas une URL valide : origine ignorée.");
  }
}
const formSources = formOrigin ? ` ${formOrigin}` : '';

/** Date `updated` (ou `date`) d'une actualité, lue dans son fichier. */
function newsLastmod(pathname) {
  const match = pathname.match(/\/(en|fr)\/news\/([a-z0-9-]+)\/$/);
  if (!match) return undefined;
  const file = `./src/content/news/${match[1]}/${match[2]}.md`;
  if (!existsSync(file)) return undefined;
  const text = readFileSync(file, 'utf8');
  const found = text.match(/^updated:\s*(\d{4}-\d{2}-\d{2})/m) ?? text.match(/^date:\s*(\d{4}-\d{2}-\d{2})/m);
  return found ? found[1] : undefined;
}

export default defineConfig({
  site: SITE_URL,
  base: BASE || '/',
  trailingSlash: 'always',
  output: 'static',
  // La coloration intégrée écrit des attributs style=, bloqués par la CSP : blocs de code en CSS seul.
  markdown: { syntaxHighlight: false },
  i18n: {
    locales: ['en', 'fr'],
    defaultLocale: 'en',
    // Pages /en/ et /fr/ ; la racine / est une page de redirection écrite à la main
    // (src/pages/index.astro) qui choisit la langue du visiteur.
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  // Content Security Policy en balise <meta> (GitHub Pages n'envoie pas d'en-têtes HTTP).
  // Astro ajoute lui-même les hashes des scripts et styles qu'il génère (script-src / style-src) ;
  // pas de 'unsafe-inline'. Limites d'une CSP en <meta> : `frame-ancestors`, `report-uri` et `sandbox`
  // sont ignorés par les navigateurs (donc non écrits ici), et la protection contre l'intégration du site
  // dans un cadre (clickjacking) n'est pas possible sur GitHub Pages sans en-tête HTTP.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self'",
        "font-src 'self'", // polices auto-hébergées (@fontsource), aucun CDN
        `connect-src 'self'${formSources}`,
        `form-action 'self'${formSources}`,
        "base-uri 'self'",
        "object-src 'none'",
        "manifest-src 'self'",
        "worker-src 'none'",
        'upgrade-insecure-requests',
      ],
      // Scripts en ligne (BaseLayout.astro et pages/index.astro) : chaque fichier calcule et déclare
      // lui-même le hash de son script, il n'y a donc rien à recalculer ici.
    },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } },
      // La page 404 et la redirection racine (noindex) n'ont pas leur place dans le sitemap.
      // Les pages de catégorie des actualités sont noindex (NewsIndex.astro).
      // Une section pas encore ouverte (actualités, voir src/i18n/nav.ts) est noindex : absente aussi.
      filter: (page) => new URL(page).pathname !== `${BASE}/` && !page.endsWith('/404/') && !page.includes('/news/category/') && (isReady('news/') || !page.includes('/news/')),
      // Date de dernière mise à jour des actualités (frontmatter), rien pour les autres pages.
      serialize: (item) => {
        const lastmod = newsLastmod(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Aucun fichier (police, image) n'est intégré en `data:` dans le CSS : la CSP reste stricte
    // (`font-src 'self'`, `img-src 'self'`) et chaque ressource est une requête vers le site lui-même.
    build: { assetsInlineLimit: 0 },
  },
});
