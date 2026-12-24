import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { newsCategories } from './data/news-categories';

// Actualités : un fichier par langue (src/content/news/en/ et fr/). `translationKey` relie les deux
// versions (même clé, langues différentes) pour le hreflang et le sélecteur de langue.
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1),
        description: z.string().min(1),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        category: z.enum(newsCategories),
        tags: z.array(z.string()).default([]),
        language: z.enum(['en', 'fr']),
        translationKey: z.string().min(1),
        image: image().optional(),
        imageAlt: z.string().optional(),
        draft: z.boolean().default(false),
      })
      // Texte alternatif obligatoire dès qu'il y a une image (SEO et accessibilité).
      .refine((entry) => !entry.image || (entry.imageAlt && entry.imageAlt.length > 0), {
        message: 'imageAlt est obligatoire quand image est renseignée',
        path: ['imageAlt'],
      }),
});

export const collections = { news };
