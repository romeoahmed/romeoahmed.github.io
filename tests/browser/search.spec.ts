import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 375, height: 540 } });

test("keyboard search opens a note on the current page", async ({ page }) => {
  await page.goto("/zh-hans/notes/");
  const note = page.getByRole("heading", { name: "少一个选项" });
  await expect(note).not.toBeInViewport();
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  const field = dialog.getByRole("searchbox");
  await expect(field).toBeFocused();
  await field.fill("先用一阵子默认值");
  const link = dialog.getByRole("link", { name: "少一个选项" });
  await expect(link).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await expect(link).toBeFocused();
  await page.keyboard.press("Enter");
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
  const alert = dialog.getByRole("alert");
  await expect(alert).toContainText("Search is unavailable");
  await expect(dialog).toHaveText(await alert.innerText(), { useInnerText: true });
  await expect(dialog.getByRole("button", { name: "Close search" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
