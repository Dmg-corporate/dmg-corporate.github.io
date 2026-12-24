// Notre résumé, écrit à la main à partir des articles de press.json. À réécrire quand la revue de presse change :
// au-delà de MAX_AGE_DAYS d'écart avec press.json, il n'est plus affiché.
import type { Lang } from '../i18n/utils';

export const MAX_AGE_DAYS = 14;
export const pressSummary: { date: string; text: Record<Lang, string> } = {
  date: '2026-12-24',
  text: {
    fr: "La BRVM fête ses 30 ans et signe un accord avec la Bourse du Rwanda. Watec, spécialiste marocain de l'eau, entre à la Bourse de Casablanca. En Côte d'Ivoire, la CDC-CI investit dans un fonds destiné aux PME, et le Sénégal obtient un nouveau prêt de la Banque africaine de développement.",
    en: "The BRVM is celebrating its 30th anniversary and has signed an agreement with the Rwanda Stock Exchange. The year is ending on a busy note in African markets. Senegal is raising funds on the regional market through a sukuk, and Mali has just raised 22 billion CFA francs. In Benin, Maroc Telecom is set to take 61% of the merged Moov and Celtiis.",
  },
};
