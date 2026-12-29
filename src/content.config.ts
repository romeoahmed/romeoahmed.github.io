import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { publicationSchema } from "./publishing/schema";

const collection = (name: "posts" | "notes") =>
  defineCollection({
    loader: glob({
      base: `./src/content/${name}`,
      pattern: "**/*.{md,mdx}",
      // Keep the extension until validation so paired .md and .mdx can't overwrite each other.
      generateId: ({ entry }) => entry,
      retainBody: false,
    }),
    schema: publicationSchema,
  });

export const collections = {
  posts: collection("posts"),
  notes: collection("notes"),
};
