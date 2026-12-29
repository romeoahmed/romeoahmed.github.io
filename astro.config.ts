import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";
import expressiveCode from "astro-expressive-code";
import pagefind from "astro-pagefind";
import { geistMono, inter } from "./src/publishing/fonts.ts";
import { documentAnchors } from "./src/publishing/markdown/anchors.ts";
import { codeOptions } from "./src/publishing/markdown/code.ts";
import { diagramsPlugin } from "./src/publishing/markdown/diagrams.ts";
import { mathPlugin } from "./src/publishing/markdown/math.ts";
import { site } from "./src/site.ts";

export default defineConfig({
  site: site.url,
  trailingSlash: "always",
  experimental: { collectionMetadata: true },
  integrations: [
    expressiveCode(codeOptions),
    mdx(),
    sitemap(),
    pagefind({
      indexConfig: {
        excludeSelectors: [
          ".expressive-code .header",
          ".expressive-code .gutter",
          ".math-display",
          "[data-footnote-ref]",
          "[data-footnote-backref]",
        ],
      },
    }),
  ],
  image: { layout: "constrained" },
  fonts: [
    {
      name: "Inter",
      cssVariable: "--font-display",
      provider: fontProviders.local(),
      options: { variants: [{ src: [inter] }] },
      // Astro's adjusted Arial wraps the cover name onto four lines while Inter loads.
      optimizedFallbacks: false,
    },
    {
      name: "Geist Mono",
      cssVariable: "--font-mono",
      provider: fontProviders.local(),
      options: { variants: [{ src: [geistMono] }] },
      fallbacks: ["monospace"],
    },
  ],
  markdown: {
    processor: satteri({
      features: { math: true },
      mdastPlugins: [mathPlugin, diagramsPlugin],
      hastPlugins: [documentAnchors],
    }),
  },
});
