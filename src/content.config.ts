import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const areaId = z.enum(['trading', 'sport', 'podnikani', 'osobni-vykon']);

const areas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/areas' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    tagline: z.string(),
    outcome: z.string(),
    icon: z.string().optional(),
    href: z.string().default('#'),
    areaId: areaId,
  }),
});

const programs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/programs' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    tagline: z.string(),
    duration: z.string().optional(),
    features: z.array(z.string()),
    price: z.string().default('[PLACEHOLDER]'),
    priceNote: z.string().optional(),
    featured: z.boolean().default(false),
    cta: z.string().default('Rezervovat konzultaci'),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    area: areaId,
    photo: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const faq = defineCollection({
  loader: file('./src/content/faq/faq.json'),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    order: z.number(),
    category: z.enum(['general', 'trading', 'sport', 'podnikani', 'osobni-vykon']).default('general'),
  }),
});

const metrics = defineCollection({
  loader: file('./src/content/metrics/metrics.json'),
  schema: z.object({
    label: z.string(),
    value: z.number(),
    suffix: z.string().default(''),
    order: z.number(),
  }),
});

export const collections = { areas, programs, testimonials, faq, metrics };
