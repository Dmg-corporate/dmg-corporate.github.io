// Constantes publiques du site.
export const SITE_NAME = 'DMG Corporate';

export const contact: { email: string; whatsapp: string } = {
  // À COMPLÉTER : adresse e-mail publique. Vide = bouton masqué.
  email: '',
  // Donné par Wesley le 24/12/2026 : +229 01 54 69 73 74. Chiffres seulement. Vide = bouton masqué.
  whatsapp: '2290154697374',
};

// Adresse donnée par Wesley le 24/12/2026. La société n'est pas immatriculée : ne pas parler de « siège social ».
export const address = {
  fr: 'Houéyiho, Cotonou, département du Littoral, Bénin',
  en: 'Houéyiho, Cotonou, Littoral Department, Benin',
} as const;

/** La même adresse, découpée pour les données structurées. */
export const postalAddress = { streetAddress: 'Houéyiho', addressLocality: 'Cotonou', addressRegion: 'Littoral', addressCountry: 'BJ' } as const;

/** Contenu de la balise de validation de Google Search Console (attribut `content`). Vide = balise absente. */
export const googleVerification: string = 'KY309M4BqNqL5ep4Mc9OXMX8JgfsDZXdA0enADiv_1M';

// Fondateur : liens publics repris de son portfolio. Vide = lien masqué.
export const founder = {
  name: 'Wesley Domingo',
  portfolio: 'https://wesley-dmg.github.io/',
  linkedin: 'https://www.linkedin.com/in/wesleydomingo01/',
  github: 'https://github.com/Wesley-dmg',
} as const;

/** Point d'envoi du formulaire (Formspree ou Web3Forms) : variable PUBLIC_, jamais de valeur dans le dépôt. */
export const web3formsKey: string = import.meta.env.PUBLIC_WEB3FORMS_KEY || '';
/** Une clé Web3Forms suffit : l'adresse d'envoi est alors connue. */
export const formEndpoint: string = import.meta.env.PUBLIC_FORM_ENDPOINT || (web3formsKey ? 'https://api.web3forms.com/submit' : '');
