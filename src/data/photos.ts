// Photos d'illustration (Unsplash et Pexels). Sources et licences : src/assets/photos/CREDITS.md.
// Les personnes photographiées ne font pas partie de DMG Corporate : ne jamais les présenter ainsi.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/utils';
import handshake from '../assets/photos/poignee-de-main.jpg';
import team from '../assets/photos/equipe-tablette.jpg';
import discussion from '../assets/photos/discussion.jpg';
import classroom from '../assets/photos/classe.jpg';
import sunset from '../assets/photos/coucher-de-soleil.jpg';
import hands from '../assets/photos/mains-reunies.jpg';
import city from '../assets/photos/ville.jpg';
import meeting from '../assets/photos/reunion.jpg';
import encounter from '../assets/photos/rencontre.jpg';
import conversation from '../assets/photos/conversation.jpg';
import laptop from '../assets/photos/ordinateur.jpg';
import teacher from '../assets/photos/enseignant.jpg';
import call from '../assets/photos/appel.jpg';
import reading from '../assets/photos/lecture.jpg';
import mutualAid from '../assets/photos/entraide.jpg';
import students from '../assets/photos/etudiants.jpg';
import agreement from '../assets/photos/accord.jpg';
import expert from '../assets/photos/experte.jpg';
import school from '../assets/photos/ecole.jpg';

export interface Photo { src: ImageMetadata; alt: Record<Lang, string> }

export const photos = {
  handshake: { src: handshake, alt: { fr: 'Deux hommes en costume se serrent la main dans un bureau', en: 'Two men in suits shaking hands in an office' } },
  team: { src: team, alt: { fr: 'Un homme et deux femmes regardent ensemble une tablette', en: 'A man and two women looking at a tablet together' } },
  discussion: { src: discussion, alt: { fr: 'Quatre personnes discutent debout autour d’une petite table', en: 'Four people talking around a small table' } },
  classroom: { src: classroom, alt: { fr: 'Deux élèves travaillent ensemble à leur table, dans une classe', en: 'Two students working together at their desk in a classroom' } },
  sunset: { src: sunset, alt: { fr: 'Coucher de soleil sur les toits d’une ville', en: 'Sunset over the rooftops of a city' } },
  hands: { src: hands, alt: { fr: 'Une équipe réunit ses mains au-dessus d’une table de réunion', en: 'A team joining hands over a meeting table' } },
  city: { src: city, alt: { fr: 'Vue aérienne d’une ville au bord de l’eau', en: 'Aerial view of a city by the water' } },
  meeting: { src: meeting, alt: { fr: 'Des collègues penchés sur un document dans une salle de réunion', en: 'Colleagues leaning over a document in a meeting room' } },
  encounter: { src: encounter, alt: { fr: 'Quatre hommes en tenue élégante se saluent dehors', en: 'Four smartly dressed men greeting each other outdoors' } },
  conversation: { src: conversation, alt: { fr: 'Trois femmes échangent sur un canapé, un ordinateur devant elles', en: 'Three women talking on a sofa with a laptop in front of them' } },
  laptop: { src: laptop, alt: { fr: 'Une femme travaille sur un ordinateur près de grandes fenêtres', en: 'A woman working on a laptop near large windows' } },
  teacher: { src: teacher, alt: { fr: 'Un enseignant aide des élèves dans une salle de classe', en: 'A teacher helping pupils in a classroom' } },
  call: { src: call, alt: { fr: 'Une femme souriante au téléphone, devant son ordinateur', en: 'A smiling woman on the phone at her laptop' } },
  reading: { src: reading, alt: { fr: 'Une femme lit sur son ordinateur portable', en: 'A woman reading on her laptop' } },
  mutualAid: { src: mutualAid, alt: { fr: 'Quatre femmes échangent en souriant autour d’une table basse', en: 'Four women talking and smiling around a coffee table' } },
  students: { src: students, alt: { fr: 'Des élèves lisent ensemble un cahier dans une grande salle', en: 'Students reading a notebook together in a large hall' } },
  agreement: { src: agreement, alt: { fr: 'Deux hommes se serrent la main sur un chemin de campagne', en: 'Two men shaking hands on a country path' } },
  expert: { src: expert, alt: { fr: 'Une femme souriante devant un tableau couvert de notes', en: 'A smiling woman in front of a board covered in notes' } },
  school: { src: school, alt: { fr: 'Une élève lit debout au milieu de sa classe', en: 'A pupil standing and reading among classmates' } },
} as const satisfies Record<string, Photo>;

export type PhotoId = keyof typeof photos;
