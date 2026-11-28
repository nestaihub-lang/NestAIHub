import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    category: z.enum([
      'AI Guides',
      'AI Reviews',
      'AI Comparisons',
      'AI for Students',
      'AI for Business',
      'Online Tools Tutorials',
      'Technology Guides',
    ]),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('NestAIHub Editorial Team'),
    featuredImage: z.string().default('/images/blog-cover.svg'),
    featuredImageAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    readingTime: z.string().default('6 min read'),
    relatedTools: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
