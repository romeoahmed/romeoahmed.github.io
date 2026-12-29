import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import { defineEcConfig, definePlugin, pluginFramesTexts } from "astro-expressive-code";
import { select, visit } from "astro-expressive-code/hast";
import { messages } from "../../i18n/messages";
import { documentLocale, localeInfo, locales } from "../../i18n/locales";

for (const locale of locales) {
  const t = messages[locale];
  pluginFramesTexts.addLocale(localeInfo[locale].tag, {
    copyButtonTooltip: t.codeCopy,
    copyButtonCopied: t.codeCopied,
    terminalWindowFallbackTitle: t.codeTerminal,
  });
}

// Reader modes can drop block elements inside <code>. Keep line breaks in the text itself.
const inlineLines = definePlugin({
  name: "Inline code lines",
  hooks: {
    postprocessRenderedLine({ line, renderData: { lineAst } }) {
      visit(lineAst, "element", (element) => {
        if (element.tagName === "div") element.tagName = "span";
      });
      if (line.text) select(".code", lineAst)?.children.push({ type: "text", value: "\n" });
    },
  },
});

export const codeOptions = defineEcConfig({
  defaultProps: { showLineNumbers: false, wrap: true },
  themeCssSelector: (theme) => `[data-theme="${theme.type}"]`,
  cascadeLayer: "vendor",
  getBlockLocale: ({ file }) => localeInfo[documentLocale(file.url)].tag,
  plugins: [pluginLineNumbers(), inlineLines],
  styleOverrides: {
    borderRadius: "3px",
    borderColor: "var(--color-rule)",
    codeFontFamily: "var(--font-mono)",
    codeFontSize: "0.875rem",
    uiFontFamily: "var(--font-display)",
    uiPaddingBlock: "0.75rem",
    codeBackground: "var(--color-surface)",
    lineNumbers: {
      foreground: "var(--color-muted)",
      highlightForeground: "var(--color-text)",
    },
    textMarkers: {
      markBackground: "var(--color-page)",
      markBorderColor: "var(--color-accent)",
    },
    frames: {
      frameBoxShadowCssValue: "none",
      tooltipSuccessBackground: "var(--color-text)",
      tooltipSuccessForeground: "var(--color-page)",
      editorActiveTabIndicatorTopColor: "var(--color-accent)",
      editorTabBarBackground: "var(--color-page)",
      editorActiveTabBackground: "var(--color-surface)",
      editorActiveTabForeground: "var(--color-text)",
      editorTabBarBorderColor: "var(--color-rule)",
      editorTabBarBorderBottomColor: "var(--color-rule)",
    },
  },
});
