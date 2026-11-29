import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file } from 'astro/loaders';

const caseStudies = defineCollection({
  loader: file('src/content/caseStudies.json'),
  schema: z.object({
    projectSlug: z.string(),
    challengeId: z.string(),
    challengeEn: z.string(),
    processId: z.array(z.string()),
    processEn: z.array(z.string()),
    decisionId: z.string(),
    decisionEn: z.string(),
    learningsId: z.array(z.string()),
    learningsEn: z.array(z.string()),
  }),
});

const labNotes = defineCollection({
  loader: file('src/content/labNotes.json'),
  schema: z.object({
    titleId: z.string(),
    titleEn: z.string(),
    date: z.string(),
    tags: z.array(z.string()),
    bodyId: z.string(),
    bodyEn: z.string(),
  }),
});

const services = defineCollection({
  loader: file('src/content/services.json'),
  schema: z.object({
    titleId: z.string(),
    titleEn: z.string(),
    descriptionId: z.string(),
    descriptionEn: z.string(),
    deliverablesId: z.array(z.string()),
    deliverablesEn: z.array(z.string()),
    timelineId: z.string(),
    timelineEn: z.string(),
  }),
});

const testimonials = defineCollection({
  loader: file('src/content/testimonials.json'),
  schema: z.object({
    quoteId: z.string(),
    quoteEn: z.string(),
    author: z.string(),
    status: z.enum(['published', 'needs-content']),
  }),
});

const now = defineCollection({
  loader: file('src/content/now.json'),
  schema: z.object({
    focusId: z.string(),
    focusEn: z.string(),
    learningId: z.string(),
    learningEn: z.string(),
    nextId: z.string(),
    nextEn: z.string(),
    updated: z.string(),
  }),
});

const episodes = defineCollection({
  loader: file('src/content/episodes.json'),
  schema: z.object({
    titleId: z.string(),
    titleEn: z.string(),
    descriptionId: z.string(),
    descriptionEn: z.string(),
    date: z.string(),
    duration: z.string(),
    audioUrl: z.string(),
    transcriptId: z.string(),
    transcriptEn: z.string(),
  }),
});

const videos = defineCollection({
  loader: file('src/content/videos.json'),
  schema: z.object({
    titleId: z.string(),
    titleEn: z.string(),
    descriptionId: z.string(),
    descriptionEn: z.string(),
    platform: z.string(),
    href: z.string(),
  }),
});

const series = defineCollection({
  loader: file('src/content/series.json'),
  schema: z.object({
    titleId: z.string(),
    titleEn: z.string(),
    descriptionId: z.string(),
    descriptionEn: z.string(),
    parts: z.array(z.string()),
  }),
});

const updates = defineCollection({
  loader: file('src/content/updates.json'),
  schema: z.object({
    date: z.string(),
    titleId: z.string(),
    titleEn: z.string(),
    bodyId: z.string(),
    bodyEn: z.string(),
    tag: z.string(),
  }),
});

const nowArchive = defineCollection({
  loader: file('src/content/nowArchive.json'),
  schema: z.object({
    date: z.string(),
    focusId: z.string(),
    focusEn: z.string(),
  }),
});

export const collections = {
  caseStudies, labNotes, services, testimonials, now,
  episodes, videos, series, updates, nowArchive,
};
