import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Content contract — see AGENTS.md & src/content.config.ts schema below.
 * plus the Designer's optional `plateType` (DESIGN_SYSTEM_V1 §7.2).
 */

const discipline = z.enum(['narrative', 'computational', 'hardware', 'software']);

const stageMode = z.enum([
  'immersive-3d',
  'plate-compare',
  'algorithm-lab',
  'hardware-showcase',
  'system-blueprint',
]);

const step = z.object({
  key: z.string().regex(/^[a-z0-9-]+$/, 'step key must be a lowercase slug'),
  label: z.string(),
  /** One-sentence note shown in the sticky step column. */
  note: z.string().optional(),
  /** Hotspot position on the drawing, in percent [x, y]. */
  point: z.tuple([z.number().min(0).max(100), z.number().min(0).max(100)]),
  /** Reserved: 3D camera bookmark for the future .glb viewport. */
  cameraPreset: z.string().nullable().default(null),
  /** Reserved: demo video timecode in seconds. */
  at: z.number().min(0).nullable().default(null),
});

const works = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/works',
    // EN and ZH share a slug by design; the collection id must stay unique per locale.
    generateId: ({ data }) => `${data.locale}-${data.slug}`,
  }),
  schema: z.object({
    id: z.string().regex(/^w-[a-z]+-\d{2}$/),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    locale: z.enum(['en', 'zh']),
    number: z.string().regex(/^\d{2}$/),
    discipline,
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    year: z.union([z.string().regex(/^\d{4}$/), z.literal('Archive')]),
    role: z.string(),
    featured: z.boolean().default(true),
    tags: z.array(z.string()).min(1),
    /** Designer §7.2 — how the plate image is composited in each theme. */
    plateType: z.enum(['lineart', 'photo']).default('photo'),
    cover: z.object({
      src: z.string(),
      alt: z.string(),
      width: z.number().int().positive().optional(),
      height: z.number().int().positive().optional(),
    }).optional(),
    /** Marks the entry as a synthetic sample written for the prototype. */
    synthetic: z.boolean().default(true),
    stage: z.object({
      mode: stageMode,
      caption: z.string(),
      modelUrl: z.string().nullable().default(null),
      demoUrl: z.string().nullable().default(null),
      videoUrl: z.string().nullable().default(null),
      compareLabels: z.tuple([z.string(), z.string()]).nullable().default(null),
    }),
    steps: z.array(step).default([]),
    aiContext: z
      .object({
        enabled: z.boolean().default(false),
        promptHints: z.array(z.string()).default([]),
        qa: z.array(z.object({
          question: z.string(),
          answer: z.string(),
          step: z.string().regex(/^[a-z0-9-]+$/),
          link: z.string(),
        })).optional(),
      })
      .default({ enabled: false, promptHints: [] }),
  }),
});

export const collections = { works };
