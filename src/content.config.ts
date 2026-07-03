import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// スタッフ(スケッター):src/content/staff/ に .md ファイルを1枚置くだけで
// 一覧・個別ページが自動生成されます。追加方法は README.md を参照。
const staff = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/staff' }),
  schema: z.object({
    name: z.string(),
    nickname: z.string().optional(),
    services: z.array(z.enum(['ベビーシッター', '家事代行'])),
    areas: z.string(),
    hours: z.string().default('応相談'),
    qualifications: z.array(z.string()).default([]),
    intro: z.string(),
    color: z.string().default('#29ABE2'),
    order: z.number().default(99),
    active: z.boolean().default(true),
  }),
});

// ブログ:src/content/blog/ に .md を置くと公開されます。
// draft: true の間は公開されません(住永さんの最終確認後に false へ)。
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { staff, blog };
