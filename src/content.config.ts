import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(true),
    author: z.string().default('Dan Shelhamer'),
  }),
});

const communities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/communities' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    region: z.string(),
    order: z.number(),
    placeholder: z.boolean().default(true),
  }),
});

export const collections = { blog, communities };
