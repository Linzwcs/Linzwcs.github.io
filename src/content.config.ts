import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const profile = defineCollection({
  loader: glob({ pattern: 'home.md', base: './src/content/profile' }),
  schema: z.object({
    siteTitle: z.string(),
    description: z.string(),
    name: z.string(),
    avatar: z.string(),
    email: z.string().email(),
    github: z.string().optional(),
    scholar: z.string().optional(),
    cv: z.string().optional(),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: 'publications.md', base: './src/content/publications' }),
  schema: z.object({
    items: z.array(z.object({
      title: z.string(),
      authors: z.string(),
      equalContribution: z.boolean().default(false),
      venue: z.string(),
      year: z.number().int(),
      category: z.enum(['agent', 'language', 'music']).optional(),
      paper: z.string().optional(),
      code: z.string().optional(),
      talk: z.string().optional(),
    })),
  }),
});

const experiences = defineCollection({
  loader: glob({ pattern: 'experiences.md', base: './src/content/experiences' }),
  schema: z.object({
    items: z.array(z.object({
      organization: z.string(),
      role: z.string(),
      date: z.string(),
      location: z.string().optional(),
      type: z.enum(['internship', 'research', 'education']),
      description: z.string().optional(),
    })),
  }),
});

export const collections = { profile, publications, experiences };
