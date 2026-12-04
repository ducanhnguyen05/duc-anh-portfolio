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
    collaboration: z.string().optional(),
    outcomeHighlight: z.string().optional(),
    /** Homepage card description (30–50 words). Also the case-study header lead unless hidden. */
    summary: z.string(),
    /** Small status label, e.g. "Shipped", "Delivered", "In Progress". Omitted when unconfirmed. */
    status: z.string().optional(),
    /** Selected tags for the homepage card. Falls back to `stack` when omitted. */
    tags: z.array(z.string()).optional(),
    /** Full technology list shown on the case-study page. */
    stack: z.array(z.string()),
    /** Optional grouped display of the stack on the case-study page (replaces the flat list). */
    stackGroups: z
      .array(
        z.object({
          label: z.string(),
          items: z.array(z.string()),
        })
      )
      .optional(),
    /** false = provisional entry: card only, no case-study page ("Case study forthcoming"). */
    caseStudy: z.boolean().default(true),
    /** Hide `summary` in the case-study header (when the body opens with its own Overview). */
    showSummaryInHeader: z.boolean().default(true),
    /** Case-study metadata. When present, replaces the legacy Context/Scope/Timeline/Outcome facts. */
    facts: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .optional(),
    /** Sub-projects with their own period and status (rendered via the `project-phases` embed). */
    phases: z
      .array(
        z.object({
          name: z.string(),
          period: z.string(),
          status: z.string(),
        })
      )
      .optional(),
    diagramId: z.enum(['smart-production']).optional(),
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
