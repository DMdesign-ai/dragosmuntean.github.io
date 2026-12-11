import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    images: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    category: z.enum(['work', 'personal']).default('work'),
    company: z.string().optional(),
    /** The one checkable figure this entry is judged on. */
    figure: z.string().optional(),
    role: z.string().optional(),
    duration: z.string().optional(),
    /** Who did the work with you, e.g. "Me, one researcher". */
    team: z.string().optional(),
    /** Outcome lines. Each may name a Lucide icon (its export name,
        e.g. "Timer"); the case page shows them in a row of three. */
    impact: z
      .array(z.union([z.string(), z.object({ text: z.string(), icon: z.string() })]))
      .default([]),
    /** A full-height mood scene that opens the case study (illustration,
        not the shipped design). shoes: version 2, sunny and layered;
        shoes-granite: version 1, kept as an alternative. phone and game put
        a looping phone beside the title. */
    hero: z.enum(['shoes', 'shoes-granite', 'phone', 'game']).optional(),
    /** The real flow, drawn at the top of the case study. Steps run in
        order; a step may hold several boxes. Facts only, from the text. */
    flow: z
      .array(
        z.array(
          z.object({
            label: z.string(),
            kind: z.enum(['step', 'check', 'removed', 'result']).default('step'),
            tag: z.string().optional(),
          }),
        ),
      )
      .default([]),
    testimonials: z
      .array(
        z.object({
          quote: z.string(),
          author: z.string(),
          role: z.string(),
        }),
      )
      .default([]),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    draft: z.boolean().default(false),
    /** Where this was originally published, e.g. "LinkedIn", "Medium". */
    platform: z.string().optional(),
    /** Canonical link to the original, if it lives somewhere else. */
    url: z.string().url().optional(),
  }),
});

const labs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/labs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** The one checkable figure this entry is judged on. */
    figure: z.string().optional(),
    /** What it was built with. */
    stack: z.array(z.string()).default([]),
    /** Where it can be used, if it is live. */
    live: z.string().optional(),
    /** Path of a self-hosted copy that can be played on the page, if any. */
    play: z.string().optional(),
    /** Slug of a related note, if one exists. */
    note: z.string().optional(),
    /** Preview image used for the hover thumbnail and any card treatment. */
    image: z.string().optional(),
    status: z.string().default('Shipped'),
  }),
});

export const collections = { projects, blog, labs };
