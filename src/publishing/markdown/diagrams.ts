import { flowchart } from "@mermaid-js/diagram-flowchart";
import { createMermaid } from "@mermaid-js/mermaid-base";
import { svgoOptimizer } from "astro/config";
import { defineMdastPlugin, type PluginFactoryContext } from "satteri";

const mermaid = createMermaid();
await mermaid.registerPlugins([flowchart]);
mermaid.initialize({
  // Reader views may strip inline styles. Keep dimensions and paint on the SVG elements.
  output: { cssVariables: false, dataAst: false },
  flowchart: { useMaxWidth: false, minNodeWidth: 80, rankSpacing: 32 },
  themeVariables: {
    mainBkg: "transparent",
    nodeBorder: "GrayText",
    nodeTextColor: "currentColor",
    lineColor: "currentColor",
    edgeLabelBackground: "Canvas",
    flowchartEdgeLabelColor: "CanvasText",
    dropShadow: "none",
  },
});

// Reader styles can collapse SVG rectangles. Preserve the title and description IDs.
const optimizer = svgoOptimizer({
  plugins: ["convertShapeToPath", "convertPathData", "removeEmptyAttrs"],
});

/** Scope SVG titles, descriptions and markers to a single diagram, including in note streams. */
export function diagramsPlugin({ data }: PluginFactoryContext) {
  const slug: unknown = data.astro?.frontmatter["slug"];
  const name = typeof slug === "string" ? slug : "diagram";
  let index = 0;
  return defineMdastPlugin({
    name: "mermaid",
    async code(node) {
      if (node.lang !== "mermaid") return;
      const id = `flow-${name}-${++index}`;
      const { svg } = await mermaid.render(id, node.value, { availableWidth: 320 });
      const image = await optimizer.optimize(svg, `${id}.svg`);
      // Safari Reader keeps inline flowcharts when the figure has a visible caption.
      const text = node.meta?.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
      const caption = text ? `<figcaption>${text}</figcaption>` : "";
      return {
        raw: `<figure class="diagram">${image}${caption}</figure>`,
        mdxExpressions: false,
      };
    },
  });
}
