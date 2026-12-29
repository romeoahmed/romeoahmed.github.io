import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import astro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    // Astro exposes each inline script as a virtual TypeScript file.
    files: ["**/*.astro", "**/*.astro/*.ts"],
    extends: [js.configs.recommended, tseslint.configs.recommended, astro.configs.recommended],
  },
  {
    files: ["src/content/**/*.astro", "src/content/**/*.astro/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: ["astro:content"],
          patterns: [
            {
              regex: "(?:^|/)(?:components|i18n|layouts|publishing|site)(?:/|\\.|$)",
              message: "Keep embeds independent of the site. Use props and CSS variables.",
            },
          ],
        },
      ],
    },
  },
);
