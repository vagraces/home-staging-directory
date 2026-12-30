import { defineCollection, z } from 'astro:content';

const cities = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    state: z.string(),
    slug: z.string(),
    description: z.string(),
    lastUpdated: z.string().optional(),
  }),
});

const companies = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    citySlug: z.string(), // e.g. "austin-tx", "denver-co"
    website: z.string().url().optional(),
    phone: z.string().optional(),
    services: z.array(z.string()),
    serviceAreas: z.array(z.string()).optional(),
    description: z.string().optional(),
    rating: z.number().min(0).max(5).optional(),
    reviewCount: z.number().optional(),
    address: z.string().optional(),
    lastVerified: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { cities, companies };
