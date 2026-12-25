import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { kindIds, topicIds } from './lib/topics';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(['active', 'on-ice', 'archived', 'completed']),
    role: z.string(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    url: z.url().optional(),
    // What the url opens: "App Store", "Play in the browser". Defaults to "Visit".
    urlLabel: z.string().optional(),
    repo: z.url().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    sortOrder: z.number().default(0),
    image: z.object({ src: z.string(), alt: z.string() }).optional(),
    // Topic whose articles are listed under the project.
    topic: z.enum(topicIds).optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    // Pointer entries (originalUrl set) may carry an excerpt instead.
    description: z.string().optional(),
    excerpt: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // First topic is the main one: it decides the "more on" links under an article.
    topics: z.array(z.enum(topicIds)).min(1),
    kind: z.enum(kindIds),
    // Expired announcements and release notes: in the archive, never recommended.
    minor: z.boolean().default(false),
    // Offers the Saent button, app, or community, which ended in 2025: shows a note above the text.
    saentEnded: z.boolean().default(false),
    // Tags from the original platforms. Used by search only.
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    originalUrl: z.url().optional(),
    sourceName: z.string().optional(),
    mediumUrl: z.url().optional(),
    lang: z.string().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    pubDate: z.coerce.date(),
    linkedinUrl: z.url().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    company: z.string(),
    description: z.string(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    location: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    relatedProjects: z.array(z.string()).default([]),
  }),
});

const workflows = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/workflows' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(['workflow', 'command']),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    tool: z.string().optional(),
    complexity: z.enum(['simple', 'intermediate', 'advanced']).optional(),
  }),
});

const media = defineCollection({
  loader: file('./src/data/media.json'),
  schema: z.object({
    title: z.string(),
    type: z.enum(['interview', 'podcast', 'talk', 'press', 'award', 'video']),
    // "2015", "2015-07", or "2015-07-08": only as precise as the source.
    date: z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/),
    url: z.url(),
    publication: z.string(),
    description: z.string().optional(),
    youtubeId: z.string().optional(),
    // Language of the page itself, when it isn't English.
    lang: z.string().optional(),
  }),
});

export const collections = { projects, writing, work, media, workflows, posts };
