import { expect, test } from "@playwright/test";

import { language, listen, serve } from "./demo.ts";

for (const path of ["/", "/builder.html"]) {
  test(`Docs follows the selected language on ${path}`, async ({ page }) => {
    const errors = listen(page);
    await serve(page);
    await page.goto(`${path}?lang=ja&seed=42`);
    const desktop = page.locator('header nav > a[data-say="pageDocs"]');
    const mobile = !(await desktop.isVisible());
    const docs = mobile ? page.locator('header kazoku-menu.fam-menu [data-say="pageDocs"]') : desktop;
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await language(page, "en");
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await language(page, "ja");
    if (mobile) await page.locator("header kazoku-menu.fam-menu button.opener").click();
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
  await page.locator("header .lang button.lang-opener").click();
  await page.locator('header .lang a[data-lang="ja"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  if (!(await page.locator("header nav > a").filter({ hasText: "デモ" }).isVisible()))
    await page.locator("header kazoku-menu.fam-menu button.opener").click();
  await page.getByRole("link", { name: "デモ", exact: true }).click();
  await expect(page.locator('[data-testid="picker"]')).toBeVisible();
  expect(errors).toEqual([]);
});
