import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 375, height: 540 } });

test("search reaches a note on the current page and restores keyboard focus", async ({ page }) => {
  await page.goto("/zh-hans/notes/");
  const note = page.getByRole("heading", { name: "少一个选项" });
  await expect(note).not.toBeInViewport();
  const trigger = page.getByRole("button", { name: "搜索" });
  await trigger.press("Control+k");
  const dialog = page.getByRole("dialog");
  const field = dialog.getByRole("searchbox");
  await expect(field).toBeFocused();
  await field.fill("默认");
  const link = dialog.getByRole("link", { name: "少一个选项" });
  await expect(link).toBeVisible();
  await link.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.press("Enter");
  await expect(field).toBeFocused();
  await link.press("Enter");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL("/zh-hans/notes/#defaults");
  await expect(note).toBeInViewport();
});

test("if the search bundle is missing the reader can dismiss a single message", async ({
  page,
}) => {
  await page.route("**/pagefind/pagefind.js", (route) => route.abort());
  await page.goto("/en/");
  const trigger = page.getByRole("button", { name: "Search" });
  await trigger.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("alert")).toContainText("Search is unavailable");
  await expect(dialog.getByRole("status")).toHaveCount(0);
  await expect(dialog.getByRole("button", { name: "Close search" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
