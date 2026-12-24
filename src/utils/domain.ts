// Adresse publique du site : SEUL endroit à changer (par exemple si un domaine en .com est acheté).
// Reprise par astro.config.mjs (canonical, hreflang, Open Graph, sitemap) et par robots.txt.
// Sans barre oblique finale. Une adresse en `.example` est traitée comme provisoire et bloque la publication.
export const SITE_URL = 'https://dmg-corporate.github.io';

export const isPlaceholderDomain: boolean = new URL(SITE_URL).hostname.endsWith('.example');
