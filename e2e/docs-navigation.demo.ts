import { expect, test } from "@playwright/test";

import { listen, serve } from "./demo.ts";

for (const path of ["/", "/builder.html"]) {
  test(`Docs follows the selected language on ${path}`, async ({ page }) => {
    const errors = listen(page);
    await serve(page);
    await page.goto(`${path}?lang=ja&seed=42`);
    const docs = page.locator('[data-say="pageDocs"]');
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await page.locator("kazoku-menu.fam-menu button.opener").click();
    await page.locator('kazoku-language-picker [data-v="en"]').click();
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await page.locator('kazoku-language-picker [data-v="ja"]').click();
    await docs.click();
    await expect(page).toHaveURL("/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    expect(errors).toEqual([]);
  });
}
test("API anchors lead through a reference and back to the native table", async ({ page }) => {
  const errors = listen(page);
  await serve(page);
  await page.goto("/api.html");
  await expect(page.locator("h1")).toHaveText("Bushu API: every export");
  expect(await page.locator("article[id]").count()).toBeGreaterThan(40);
  await page.locator("#main-radicalForm h3 a").click();
  await expect(page.locator("h1")).toContainText("radicalForm");
  await expect(page.locator("main")).toContainText("key");
  await page.locator("kazoku-menu.fam-menu button.opener").click();
  await page.locator('header .lang a[data-lang="ja"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await page.getByRole("link", { name: "デモ", exact: true }).click();
  await expect(page.locator('[data-testid="picker"]')).toBeVisible();
  expect(errors).toEqual([]);
});
