import { expect, test } from "@playwright/test";

const pause = "/en/posts/the-shape-of-a-pause/";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 640 } });

  test("a translated article keeps its byline, figures and equation links", async ({ page }) => {
    await page.goto(pause);
    await page.getByRole("link", { name: "简体中文" }).click();
    await expect(page).toHaveURL("/zh-hans/posts/motion-and-stillness/");
    const article = page.getByRole("article");
    await expect(article.getByRole("heading", { level: 1 })).toBeVisible();
    const author = article.getByRole("link", { name: "Romeo Ahmed" });
    await expect(author).toBeVisible();
    await expect(author).toHaveAttribute("rel", "author");
    const figure = article.getByRole("figure").filter({ has: page.getByRole("img") });
    const diagram = figure.getByRole("img", { name: /\S/ });
    await expect(diagram).toBeVisible();
    await expect(diagram).toHaveAccessibleDescription(/\S/);
    await expect(figure.locator("figcaption")).toBeVisible();
    await expect(article.locator("figcaption").filter({ hasText: "87.5%" })).toBeVisible();
    await expect(article.getByRole("slider")).toHaveCount(0);
    // Reader modes need the line breaks even when they discard the syntax highlighting.
    await expect(article.locator("pre code")).toHaveText(/\n[ \t]+\S/);
    await article.getByRole("link", { name: "上式" }).click();
    await expect(article.locator("#ease:target")).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  });
});

test("the chosen theme follows navigation and system mode follows the browser", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en/");
  const root = page.locator("html");
  const background = () => root.evaluate((element) => getComputedStyle(element).backgroundColor);
  const light = await background();
  const appearance = page.getByRole("button", { name: "Appearance" });
  await appearance.click();
  await page.getByRole("radio", { name: "Dark" }).check();
  await expect(root).not.toHaveCSS("background-color", light);
  const dark = await background();
  await page.keyboard.press("Escape");
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Notes" })
    .click();
  await expect(page).toHaveURL("/en/notes/");
  await expect(root).toHaveCSS("background-color", dark);
  await appearance.click();
  await page.getByRole("radio", { name: "System" }).check();
  await expect(root).toHaveCSS("background-color", light);
  await page.goBack();
  await expect(page).toHaveURL("/en/");
  await expect(root).toHaveCSS("background-color", light);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(root).toHaveCSS("background-color", dark);
});

test("the motion example can be scrubbed with the keyboard when playback is disabled", async ({
  page,
}) => {
  await page.goto(pause);
  const slider = page.getByRole("slider");
  await expect(slider).toHaveAttribute("aria-valuetext", /50%.*87\.5%/);
  const play = page.getByRole("button", { name: "Play both" });
  await play.click();
  await expect(slider).toHaveValue("100");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(play).toBeHidden();
  await slider.press("Home");
  await slider.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuetext", /^1%.* 3%$/);
});
