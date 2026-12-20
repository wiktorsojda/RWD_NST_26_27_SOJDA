import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const wpisy = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wpisy' }),
  schema: z.object({
    tytul: z.string(),
    zajawka: z.string(),
    kategoria: z.enum(['przelew', 'espresso', 'palarnia', 'wywiady']),
    data: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    czas: z.number().int().positive(),
    autor: z.string(),
    zdjecie: z.string(),
    alt: z.string(),
    podpis: z.string().optional(),
    parametry: z
      .array(
        z.object({
          etykieta: z.string(),
          wartosc: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { wpisy };
