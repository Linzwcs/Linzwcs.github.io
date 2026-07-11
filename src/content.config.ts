import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const link = z.object({
  label: z.string(),
  url: z.string(),
});

const profile = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/profile' }),
  schema: z.object({
    siteTitle: z.string(),
    description: z.string(),
    name: z.string(),
    role: z.string(),
    institution: z.string(),
    avatar: z.string(),
    email: z.string().email(),
    github: z.string().optional(),
    scholar: z.string().optional(),
    cv: z.string().optional(),
    bilibili: z.string().optional(),
    projectsIntro: z.string().optional(),
    beyondIntro: z.string().optional(),
    footerText: z.string().optional(),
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
      category: z.enum(['agent', 'language', 'music']),
      featured: z.boolean().default(false),
      paper: z.string().optional(),
      code: z.string().optional(),
      talk: z.string().optional(),
    })),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: 'projects.md', base: './src/content/projects' }),
  schema: z.object({
    items: z.array(z.object({
      title: z.string(),
      status: z.string(),
      description: z.string(),
      url: z.string().optional(),
      links: z.array(link).default([]),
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
      type: z.enum(['research', 'education']),
      description: z.string().optional(),
    })),
  }),
});

const awards = defineCollection({
  loader: glob({ pattern: 'awards.md', base: './src/content/awards' }),
  schema: z.object({
    items: z.array(z.object({
      title: z.string(),
      award: z.string(),
      year: z.number().int(),
    })),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: 'services.md', base: './src/content/services' }),
  schema: z.object({
    items: z.array(z.object({
      title: z.string(),
      role: z.string().optional(),
      description: z.string(),
    })),
  }),
});

const music = defineCollection({
  loader: glob({ pattern: 'music.md', base: './src/content/music' }),
  schema: z.object({
    items: z.array(z.object({
      title: z.string(),
      type: z.string(),
      platform: z.string(),
      url: z.string(),
      cover: z.string().optional(),
      description: z.string().optional(),
    })),
  }),
});

const updates = defineCollection({
  loader: glob({ pattern: 'updates.md', base: './src/content/updates' }),
  schema: z.object({
    items: z.array(z.object({
      date: z.string(),
      text: z.string(),
      links: z.array(link).default([]),
    })),
  }),
});

export const collections = {
  profile,
  publications,
  projects,
  experiences,
  awards,
  services,
  music,
  updates,
};
