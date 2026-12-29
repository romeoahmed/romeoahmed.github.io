import { satteriHeadingIdsPlugin } from "@astrojs/markdown-satteri";
import { defineHastPlugin, type HastPluginList, type PluginFactoryContext } from "satteri";
import { documentLocale } from "../../i18n/locales";
import { messages } from "../../i18n/messages";

const footnoteLabel = "site:footnotes";

export function documentAnchors({ data, fileURL }: PluginFactoryContext) {
  const t = messages[documentLocale(fileURL)];
  const slug: unknown = data.astro?.frontmatter["slug"];
  const prefix =
    data.astro?.collection?.name === "notes" && typeof slug === "string" ? `${slug}--` : "";
  const footnotes = defineHastPlugin({
    name: "footnotes",
    element: {
      filter: ["h2", "a"],
      visit(node, context) {
        // Before Astro adds heading IDs, only the generated label has this ID.
        if (node.properties["id"] === "footnote-label") {
          context.replaceNode(node, {
            ...node,
            tagName: prefix ? "h3" : "h2",
            properties: { ...node.properties, id: footnoteLabel },
            children: [{ type: "text", value: t.footnotes }],
          });
        }
        if ("dataFootnoteRef" in node.properties) {
          context.setProperty(node, "ariaDescribedBy", [prefix + footnoteLabel]);
        }
        if ("dataFootnoteBackref" in node.properties) {
          context.setProperty(
            node,
            "ariaLabel",
            String(node.properties["ariaLabel"]).replace(messages.en.footnoteBack, t.footnoteBack),
          );
        }
      },
    },
  });
  return prefix ? [footnotes, ...noteAnchors(prefix)] : footnotes;
}

// A note can link to a heading further down, so collect all targets before rewriting links.
function noteAnchors(prefix: string): HastPluginList {
  const targets = new Set<string>();
  return [
    satteriHeadingIdsPlugin(),
    {
      name: "note-ids",
      element: {
        filter: ["a", "li", "h1", "h2", "h3", "h4", "h5", "h6"],
        visit(node, context) {
          const { id } = node.properties;
          if (typeof id !== "string") return;
          targets.add(id);
          context.setProperty(node, "id", prefix + id);
        },
      },
    },
    {
      name: "note-links",
      element: {
        filter: ["a"],
        visit(node, context) {
          const { href } = node.properties;
          if (typeof href !== "string" || !href.startsWith("#")) return;
          const hash = href.slice(1);
          if (targets.has(hash) || targets.has(decodeURIComponent(hash))) {
            context.setProperty(node, "href", `#${prefix}${hash}`);
          }
        },
      },
    },
  ];
}
