import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    order: z.number().int().positive(),
    featured: z.boolean().default(false),
    category: z.enum(['selected', 'additional']),
    title: z.string(),
    shortTitle: z.string(),
    seoDescription: z.string(),
    context: z.string(),
    timeline: z.string().optional(),
    collaboration: z.string(),
    outcomeHighlight: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    diagramId: z
      .enum(['smart-production', 'grading-system', 'rfid-platform'])
      .optional(),
    spectrumAsset: z
      .object({
        src: z.string(),
        alt: z.string(),
        caption: z.string(),
      })
      .optional(),
    evidenceLinks: z
      .array(
        z.object({
          label: z.string(),
          url: z.url(),
          verified: z.boolean().default(true),
        })
      )
      .default([]),
  }),
});

export const collections = { projects };
