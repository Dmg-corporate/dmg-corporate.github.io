import type { Lang } from '../i18n/utils';

// z.coerce.date() donne minuit UTC : on formate en UTC pour éviter un décalage d'un jour.
export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);
}

export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);
