import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const control = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('range'),
    prop: z.string().startsWith('--'),
    label: z.string(),
    min: z.number(),
    max: z.number(),
    step: z.number().default(1),
    value: z.number(),
    unit: z.string().default(''),
  }).refine((c) => c.min <= c.value && c.value <= c.max, { message: 'A range value must sit between min and max.' }),
  z.object({
    type: z.literal('color'),
    prop: z.string().startsWith('--'),
    label: z.string(),
    value: z.string().regex(/^#[0-9a-f]{6}$/i),
  }),
  z.object({
    type: z.literal('select'),
    prop: z.string().startsWith('--'),
    label: z.string(),
    // A label lets an option name what it shows in both themes, such as "gold or neon", while the CSS keeps one value.
    options: z.array(z.union([
      z.string().transform((value) => ({ value, label: value })),
      z.object({ value: z.string(), label: z.string() }),
    ])).min(2),
    value: z.string(),
  }).refine((c) => c.options.some((option) => option.value === c.value), { message: 'A select value must be one of its options.' }),
]);

// Text in backticks renders as <code>, so an unpaired backtick would turn the rest of the sentence into code.
const prose = z.string().refine((text) => text.split('`').length % 2 === 1, 'Pair every backtick.');

const demo = z.object({
  slug: z.string(),
  title: z.string(),
  kind: z.enum(['basics', 'use-case', 'creative']),
  description: prose,
  fallback: prose,
  height: z.number().default(360),
  loops: z.boolean().default(false),
  controls: z.array(control).min(1, 'Every demo needs at least one control.'),
});

const features = defineCollection({
  loader: glob({ base: './src/content/features', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    syntax: z
      .array(
        z.object({
          text: z.string(),
          kind: z.enum(['property', 'value', 'function', 'tag', 'attribute', 'punctuation']),
        }),
      )
      .min(1),
    webFeature: z.string(),
    summary: prose,
    mdn: z.url(),
    // @supports can't test an HTML feature, such as an attribute, so a page may give a script expression instead.
    supports: z.string().optional(),
    supportsScript: z.string().optional(),
    // The home page filter writes each tag into a CSS attribute selector.
    tags: z.array(z.string().regex(/^[a-z0-9-]+$/, 'Use lowercase words joined by hyphens.')),
    // The real names people search for. The home page list sorts each feature by its first name.
    names: z.array(z.string()).min(1),
    audiences: z.array(z.enum(['design', 'ux', 'motion', 'engineering'])).min(1),
    demos: z.array(demo).min(1),
    further: z.array(z.object({ title: z.string(), url: z.url() })).default([]),
    related: z.array(z.string()).default([]),
  }).refine((data) => data.supports || data.supportsScript, 'Give supports, supportsScript or both.'),
});

export const collections = { features };
