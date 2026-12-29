import { satteriHeadingIdsPlugin } from "@astrojs/markdown-satteri";
import { defineHastPlugin, type HastNode, type PluginFactoryContext } from "satteri";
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
  return prefix ? [footnotes, satteriHeadingIdsPlugin(), noteAnchors(prefix)] : footnotes;
}

/** Notes share a document. Keep headings, footnotes and their links local to each entry. */
function noteAnchors(prefix: string) {
  const targets = new Set<string>();
  const links = new Map<Readonly<HastNode>, string>();

  return defineHastPlugin({
    name: "note-anchors",
    element: {
      filter: ["a", "li", "h1", "h2", "h3", "h4", "h5", "h6"],
      visit(node, context) {
        const { id, href } = node.properties;
        if (typeof id === "string") {
          targets.add(id);
          context.setProperty(node, "id", prefix + id);
        }
        if (typeof href === "string" && href.startsWith("#")) links.set(node, href.slice(1));
      },
    },
    after(_, context) {
      for (const [link, hash] of links) {
        if (targets.has(hash) || targets.has(decodeURIComponent(hash))) {
          context.setProperty(link, "href", `#${prefix}${hash}`);
        }
      }
    },
  });
}
