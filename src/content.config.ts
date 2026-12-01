import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum([
      'Volcano Guides',
      'Packing & Gear',
      'Overland Routes',
      'Local Culture',
    ]),
    readTime: z.string(),
    coverAssetKey: z.string(),
    coverAlt: z.string(),
    featured: z.boolean().default(false),
    author: z.string().default('NusaTrails Team'),
    tags: z.array(z.string()).default([]),
    relatedTripSlugs: z.array(z.string()).default([]),
    inlinePhotoKey: z.string().optional(),
    inlinePhotoAlt: z.string().optional(),
    inlinePhotoCaption: z.string().optional(),
  }),
});

export const collections = { blog };

