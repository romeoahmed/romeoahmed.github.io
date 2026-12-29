import { readFile } from "node:fs/promises";
import { measure, type Node, type RenderOptions, type TextNode } from "takumi-js";
import { ImageResponse } from "takumi-js/response";
import { north, south } from "../components/artwork/geometry";
import { site } from "../site";
import { inter } from "./fonts";

const interFont = new URL(import.meta.resolve(inter));
const noto = new URL(import.meta.resolve("@fontsource-variable/noto-sans-sc/index.css"));
const fontFamily = "Inter, Noto Sans SC Variable";

// Takumi selects the local font files by the unicode-range rules in Fontsource's CSS.
const options = {
  css: await readFile(noto, "utf8"),
  fonts: [{ name: "Inter", data: await readFile(interFont) }],
  images: { fetch: async (path) => new Response(await readFile(new URL(path, noto))) },
  emoji: false,
} satisfies RenderOptions;

const artwork = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-270 -270 540 540" width="540" height="540">
  <g transform="rotate(-30)" fill="#f43d21">
    <path transform="translate(12 -8)" d="${north}"/>
    <path transform="translate(-12 8) rotate(180)" d="${south}"/>
  </g>
</svg>`;
const cover = `data:image/svg+xml;base64,${Buffer.from(artwork).toString("base64")}`;

export async function socialImage(title: string, label: string) {
  const headline = {
    type: "text",
    text: title,
    style: {
      display: "block",
      width: 625,
      fontFamily,
      fontSize: 86,
      fontWeight: 650,
      letterSpacing: "-0.025em",
      lineHeight: 1.1,
      textWrap: "balance",
      overflowWrap: "anywhere",
      lineClamp: 5,
    },
  } satisfies TextNode;
  // Leave space above and below for the edition and byline, regardless of script.
  const { height } = await measure(headline, { ...options, width: headline.style.width });
  if (height > 380) headline.style.fontSize = 60;

  const tree: Node = {
    type: "container",
    style: {
      display: "flex",
      width: "100%",
      height: "100%",
      padding: 64,
      flexDirection: "column",
      justifyContent: "space-between",
      fontFamily,
      fontWeight: 500,
      fontSize: 26,
      backgroundColor: "#f8f6ef",
      color: "#161619",
    },
    children: [
      { type: "text", text: label },
      headline,
      { type: "text", text: title === site.author ? site.motto : site.author },
      {
        type: "image",
        src: cover,
        style: { position: "absolute", top: 50, right: -8, width: 530, height: 530 },
      },
    ],
  };
  return new ImageResponse(tree, { ...options, width: 1200, height: 630 });
}
