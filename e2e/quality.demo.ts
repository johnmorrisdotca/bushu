import process from "node:process";
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

import { open, picker, serve } from "./demo.ts";

const views: { name: string; show: (page: Page) => Promise<void> }[] = [
  {
    name: "radical-picker",
    async show(page) {
      await open(page, "?lang=en&help=off&parts=日月&kanji=明");
      await expect(picker(page).locator(".bp-big")).toHaveText("明");
    },
  },
  {
    name: "embed-builder",
    async show(page) {
      await serve(page);
      await page.goto("/builder.html?lang=en");
      await expect(page.locator("#bld-stage .bp-tile").first()).toBeVisible();
      await expect(page.locator("#bld-code")).toContainText("<bushu-picker");
    },
  },
  {
    name: "embedded-picker",
    async show(page) {
      await page.setViewportSize({ width: 390, height: 844 });
      await serve(page);
      await page.goto("/embed/?lang=ja&theme=dark&size=small&parts=日月&kanji=明");
      await expect(page.locator("bushu-picker .bp-big")).toHaveText("明");
    },
  },
];

test.use({ colorScheme: "light" });

for (const { name, show } of views) {
  test(`${name} matches its screenshot`, async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name !== "chromium-desk" || process.platform !== "linux",
      "baselines use the Linux CI image's Chromium and fonts",
    );
    await show(page);
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await expect(page).toHaveScreenshot(`${name}.png`, { animations: "disabled", fullPage: true });
  });

  test(`${name} has no axe violations`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium-desk", "scan each view once");
    await show(page);
    await checkAccessibility(page);
  });
}

for (const path of ["/docs/", "/docs/ja/", "/api.html"]) {
  test(`${path} has no axe violations`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium-desk", "scan each view once");
    await serve(page);
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    await checkAccessibility(page);
  });
}

async function checkAccessibility(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    violations.map(({ id, nodes }) => ({
      id,
      failures: nodes.map(({ target, failureSummary }) => `${target.join(" ")}: ${failureSummary}`),
    })),
  ).toEqual([]);
}
