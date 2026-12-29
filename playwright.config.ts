import { defineConfig } from "@playwright/test";

const preview = new URL("http://127.0.0.1:4393");

export default defineConfig({
  forbidOnly: Boolean(process.env.CI),
  projects: [
    { name: "publishing", testDir: "./tests/publishing" },
    {
      name: "browser",
      testDir: "./tests/browser",
      use: { baseURL: preview.href, channel: "chromium" },
      webServer: {
        command: `astro preview --host ${preview.hostname} --port ${preview.port} --ignore-lock`,
        url: preview.href,
      },
    },
  ],
});
