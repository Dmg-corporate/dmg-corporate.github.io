// PROVISOIRE : le nom de domaine n'est pas décidé. C'est le SEUL endroit à changer.
// Repris par astro.config.mjs (canonical, hreflang, Open Graph, sitemap) et par robots.txt.
// `.example` est réservé et n'appartient à personne. Sans barre oblique finale.
export const SITE_URL = 'https://dmg-corporate.example';

export const isPlaceholderDomain: boolean = new URL(SITE_URL).hostname.endsWith('.example');
