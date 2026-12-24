import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/utils';

export interface PortfolioItem {
  name: string;
  kind: 'stake' | 'partner';
  text: Record<Lang, string>;
  logo?: ImageMetadata;
  website?: string;
}

// Participations et partenaires RÉELS et annoncés seulement, avec leur accord pour le nom et le logo.
// Vide : la ligne défilante montre des emplacements libres.
export const portfolio: readonly PortfolioItem[] = [];
