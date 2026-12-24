// Constantes publiques du site.
export const SITE_NAME = 'DMG Corporate';

export const contact: { email: string; whatsapp: string } = {
  // À COMPLÉTER : adresse e-mail publique. Vide = bouton masqué.
  email: '',
  // À COMPLÉTER : numéro WhatsApp avec indicatif, chiffres seulement. Vide = bouton masqué.
  whatsapp: '',
};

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
