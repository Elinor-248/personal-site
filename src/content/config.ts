import { defineCollection, z } from 'astro:content';

const writing = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    description: z.string(),
    descriptionEn: z.string().optional(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    summary: z.string(),
    summaryEn: z.string().optional(),
    pain: z.string().optional(),
    painEn: z.string().optional(),
    solve: z.string().optional(),
    solveEn: z.string().optional(),
    tag: z.enum(['研究', '工具', '接案']),
    status: z.enum(['進行中', '已上線', '已封存']).default('進行中'),
    repo: z.string().url().optional(),
    live: z.string().url().optional(),
    image: z.string().optional(),
    pubDate: z.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing, projects };
