import type { ImageMetadata } from 'astro';
import aiDark from '../assets/brand/ai-sombre.svg';
import aiLight from '../assets/brand/ai-clair.svg';
import fondationDark from '../assets/brand/fondation-sombre.svg';
import fondationLight from '../assets/brand/fondation-clair.svg';
import type { PhotoId } from './photos';

export type EntityId = 'ai' | 'fondation';

export interface Entity {
  /** Préfixe des textes courts : `entities.<id>.name`, `.role`, `.text`. */
  id: EntityId;
  /** Préfixe des textes de la page dédiée. */
  page: 'entityAi' | 'entityFondation';
  /** Chemin de la page dédiée sous /{lang}/. Neutre : le nom « Noema » n'est pas confirmé. */
  path: string;
  /** Losange pour fond sombre et pour fond clair. */
  symbol: { dark: ImageMetadata; light: ImageMetadata };
  /** Adresse du futur site de l'entité. Vide = bouton masqué. */
  website: string;
  cover: PhotoId;
  activities: readonly { id: 'a' | 'b' | 'c' | 'd'; photo: PhotoId }[];
  more: PhotoId;
}

export const entities: readonly Entity[] = [
  {
    id: 'ai', page: 'entityAi', path: 'entities/ai/', symbol: { dark: aiDark, light: aiLight }, website: '', cover: 'laptop',
    activities: [{ id: 'a', photo: 'expert' }, { id: 'b', photo: 'meeting' }, { id: 'c', photo: 'reading' }, { id: 'd', photo: 'discussion' }], more: 'team',
  },
  {
    id: 'fondation', page: 'entityFondation', path: 'entities/foundation/', symbol: { dark: fondationDark, light: fondationLight }, website: '', cover: 'classroom',
    activities: [{ id: 'a', photo: 'teacher' }, { id: 'b', photo: 'students' }, { id: 'c', photo: 'mutualAid' }], more: 'school',
  },
];
