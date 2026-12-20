import { defineCollection,} from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const sharedSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
});

export const collections = {
  blog: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
    schema: sharedSchema.extend({
      date: z.coerce.date(),
    }),
  }),
  docs: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
    schema: sharedSchema.extend({
      category: z.enum(['web前端', 'Java后端', '数据库', 'tools']).default('Java后端'),
    }),
  }),
};