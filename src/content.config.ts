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
    dateModified: z.string().optional(),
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

const eastValley = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/east-valley' }),
  schema: z.object({
    url: z.string(),
    title: z.string(),
    seoTitle: z.string(),
    metaDescription: z.string(),
    lastChecked: z.string(),
    datePublished: z.string(),
    schemaType: z.enum(['Article', 'AboutPage', 'CollectionPage']),
    author: z.string(),
    breadcrumbs: z.array(z.object({ label: z.string(), href: z.string() })),
    sourceIds: z.array(z.string()),
    internalLinks: z.array(z.object({ text: z.string(), href: z.string() })),
    cta: z.object({ label: z.string(), href: z.string() }),
    cards: z
      .array(
        z.object({
          title: z.string(),
          href: z.string(),
          blurb: z.string(),
          lastChecked: z.string(),
        }),
      )
      .optional(),
    schemaItemList: z.boolean().optional(),
    placeholders: z
      .object({
        heroPhoto: z
          .union([
            z.string(),
            z.object({
              src: z.string(),
              alt: z.string().default(''),
              credit: z.string(),
            }),
          ])
          .optional(),
        fromDan: z.string().optional(),
        audio: z.string().optional(),
        newsletterSignup: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { blog, communities, eastValley };
