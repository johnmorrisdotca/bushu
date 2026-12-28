import { expect, test } from "@playwright/test";

import { language, open, picker, serve, tile } from "./demo.ts";

test("Put it in your page follows the parts chosen on the page, in either language", async ({ page }) => {
  const errors = await open(page, "?lang=en&help=off&parts=");
  const code = page.locator("#embed-panel pre").first();
  await tile(page, "木").click();
  await page.locator("#tab-use").click();
  await expect(code).toContainText('parts="木"');
  await expect(page.locator("#embed-panel bushu-picker")).toHaveAttribute("parts", "木");
  await page.locator('#embed-size button[data-value="320"]').click();
  await expect(code).toContainText('size="small"');
  await expect(page.locator("#put-title")).toHaveText("Put it in your page");
  await language(page, "ja");
  await expect(page.locator("#put-title")).toHaveText("自分のページに入れる");
  await expect(code).toContainText('lang="ja"');
  await page.locator("#tab-lookup").click();
  await expect(picker(page).locator(`.bp-chip[data-radical="木"]`)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("the code names こざとへん by its key, because its shape is おおざと's too", async ({ page }) => {
  const errors = await open(page, "?lang=en&help=off&parts=");
  await tile(page, "阡").click();
  await page.locator("#tab-use").click();
  const panel = page.locator("#embed-panel");
  await expect(panel.locator("pre").first()).toContainText('parts="阡"');
  await expect(panel.locator(`bushu-picker .bp-chip[data-radical="阡"]`)).toBeVisible();
  const labels = () =>
    page.evaluate(() =>
      (document.getElementById("embed-panel") as HTMLElement & { items: { id: string; label: string }[] }).items.filter(
        (item) => item.id === "阡",
      ),
    );
  expect(await labels()).toEqual([{ id: "阡", label: "阝" }]);
  await panel.getByRole("tab", { name: "iframe" }).click();
  await expect(panel.locator("pre").first()).toContainText(`parts=${encodeURIComponent("阡")}`);
  expect(errors).toEqual([]);
});

for (const width of [320, 480, 640]) {
  test(`the frame the code names, ${width} px wide, shows the whole picker and its credit`, async ({ page }) => {
    await open(page, "?lang=en&help=off");
    await page.locator("#tab-use").click();
    await page.locator(`#embed-size button[data-value="${width}"]`).click();
    await page.locator("#embed-panel").getByRole("tab", { name: "iframe" }).click();
    const code = (await page.locator("#embed-panel pre").first().textContent())!;
    const height = Number(/height="(\d+)"/.exec(code)![1]);
    const query = /embed\/\?([^"]*)"/.exec(code)![1]!.replaceAll("&amp;", "&");
    await serve(page);
    await page.setViewportSize({ width, height });
    for (const lang of ["en", "ja"]) {
      await page.goto(`/embed/?${query.replace("lang=en", `lang=${lang}`)}`);
      await expect(page.locator("bushu-picker .bp-tile").first()).toBeVisible();
      const credit = page.locator("kazoku-page-credits");
      await expect(credit).toContainText("RADKFILE");
      const box = (await page.locator("bushu-picker").boundingBox())!;
      const line = (await credit.boundingBox())!;
      const grid = (await page.locator("bushu-picker .bp-grid").boundingBox())!;
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(grid.y + grid.height).toBeLessThanOrEqual(line.y + 1);
      expect(line.y + line.height).toBeLessThanOrEqual(height);
    }
  });
}
