import { z } from "astro/zod";

export const tags = ["design", "web", "mathematics", "interaction", "engineering"] as const;
export type Tag = (typeof tags)[number];

const date = z.iso.date().pipe(z.coerce.date());

export const publicationSchema = z
  .strictObject({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    publishedAt: date,
    updatedAt: date.optional(),
    draft: z.boolean().default(false),
    sample: z.boolean().default(false),
    tags: z
      .array(z.enum(tags))
      .refine((tags) => new Set(tags).size === tags.length, "Tags must be unique")
      .default([]),
  })
  .refine(({ publishedAt, updatedAt }) => !updatedAt || updatedAt >= publishedAt, {
    path: ["updatedAt"],
    error: "The revision date must not precede publication",
  });
