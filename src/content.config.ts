import { defineCollection} from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod'

const blankToUndefined = (value: unknown) => (value === '' || value === null ? undefined : value);

const optionalUrl = z.preprocess(blankToUndefined, z.string().url().optional().catch(undefined));

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.preprocess(blankToUndefined, z.string().optional()),
      time: z.preprocess(blankToUndefined, z.string().optional()),
      location: z.preprocess(blankToUndefined, z.string().optional()),
      registrationUrl: optionalUrl,
      cover: z.preprocess(blankToUndefined, image().optional()),
      afterEvent: z
        .preprocess(
          blankToUndefined,
          z
            .object({
              recap: z.preprocess(blankToUndefined, z.string().optional()),
              gallery: z
                .preprocess(
                  (value) => {
                    if (value === '' || value === null || value === undefined) return [];
                    const list = Array.isArray(value) ? value : [value];
                    return list.map((item) => (typeof item === 'string' ? { image: item } : item));
                  },
                  z.array(
                    z.object({
                      image: image(),
                      caption: z.preprocess(blankToUndefined, z.string().optional()),
                    }),
                  ),
                )
                .default([]),
              albumUrl: optionalUrl,
            })
            .optional(),
        )
        .transform((value) => value ?? { gallery: [] }),
      draft: z.boolean().optional().default(false),
    }),
});

const organizers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/organizers' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    draft: z.boolean().optional().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().optional(),
  }),
});

export const collections = { events, organizers, blog, pages };