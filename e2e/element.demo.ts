// The tag: `<bushu-picker>` on a page of nothing else, with its attributes and its events.
import { expect, test } from "@playwright/test";

import type { BushuPicker } from "../src/element.ts";
import type { BushuEventDetail } from "../src/picker.ts";
import { bare } from "./demo.ts";

declare global {
  interface Window {
    heard: (BushuEventDetail | { pick: BushuEventDetail["kanji"]; parts: BushuEventDetail["parts"] })[];
  }
}

test("the tag loads its data, draws the grid, and honours its attributes", async ({ page }) => {
  const errors = await bare(page, `<bushu-picker id="p" lang="ja" parts="氵 日" limit="10"></bushu-picker>`);
  const picker = page.locator("#p");
  await expect(picker.locator(".bp-tile")).toHaveCount(253);
  await expect(picker.locator(".bp-chip")).toHaveCount(2);
  await expect(picker.locator(".bp-kanji")).toHaveCount(10);
  await expect(picker.locator(".bp-says")).toContainText("最初の10字");
  await expect(picker.locator(".bp-strokes").first()).toHaveText("1画");
  expect(errors).toEqual([]);
});

test("the tag changes when its attributes do, and tells the page what is chosen", async ({ page }) => {
  const errors = await bare(page, `<bushu-picker id="p"></bushu-picker>`);
  const picker = page.locator("#p");
  await expect(picker.locator(".bp-tile")).toHaveCount(253);
  await page.evaluate(() => {
    window.heard = [];
    document
      .getElementById("p")!
      .addEventListener("bushu-change", (event) => window.heard.push((event as CustomEvent<BushuEventDetail>).detail));
    document.getElementById("p")!.addEventListener("bushu-pick", (event) => {
      const { kanji, parts } = (event as CustomEvent<BushuEventDetail>).detail;
      window.heard.push({ pick: kanji, parts });
    });
  });
  await picker.evaluate((element) => element.setAttribute("parts", "日 月"));
  await expect(picker.locator(".bp-chip")).toHaveCount(2);
  await picker.locator('.bp-kanji[data-kanji="明"]').click();
  const heard = await page.evaluate(() => window.heard);
  expect(heard.some((detail) => "chosen" in detail && detail.chosen.join("") === "日月")).toBe(true);
  expect(heard.at(-1)).toEqual({ pick: "明", parts: ["日", "月"] });
  await picker.evaluate((element) => element.setAttribute("lang", "ja"));
  await expect(picker.locator(".bp-chip").first()).toContainText("ひ");
  await picker.evaluate((element) => (element as BushuPicker).clear());
  await expect(picker.locator(".bp-chip")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("initial and reflected parts resolve aliases and keep empty intersections", async ({ page }) => {
  await bare(page, `<bushu-picker id="p" parts="氵 汁"></bushu-picker>`);
  const picker = page.locator("#p");
  await expect(picker.locator(".bp-chip")).toHaveCount(1);
  const changes = await picker.evaluate((element: BushuPicker) => {
    const seen: BushuEventDetail[] = [];
    element.addEventListener("bushu-change", (event) => seen.push((event as CustomEvent<BushuEventDetail>).detail));
    element.parts = "日 月";
    element.parts = "月 日 日";
    element.parts = "水 日 月 水";
    return seen.map(({ chosen, matches }) => ({ chosen, matches }));
  });
  expect(changes).toEqual([
    { chosen: ["日", "月"], matches: 31 },
    { chosen: ["日", "月", "水"], matches: 0 },
  ]);
  await expect(picker.locator(".bp-chip")).toHaveCount(3);
  await expect(picker.locator(".bp-kanji")).toHaveCount(0);
});

test("attribute removal restores host settings and the picker follows inherited language", async ({ page }) => {
  await bare(
    page,
    `<section lang="ja-JP"><bushu-picker id="p" lang="en" parts="汁" kanji="明" limit="2" label="My picker"></bushu-picker></section>`,
  );
  const picker = page.locator("#p");
  await expect(picker.locator(".bp-kanji")).toHaveCount(2);
  await expect(picker).toHaveAttribute("aria-label", "My picker");
  await picker.evaluate((element: BushuPicker) => {
    element.options = { kanji: "海", limit: 4, names: () => ({ name: "特別", meaning: "Custom" }) };
    element.removeAttribute("lang");
    element.removeAttribute("limit");
    element.removeAttribute("kanji");
  });
  await expect(picker.locator(".bp-kanji")).toHaveCount(4);
  await expect(picker.locator(".bp-big")).toHaveText("海");
  await expect(picker.locator(".bp-chip")).toContainText("特別");
  await expect(picker).toHaveAttribute("aria-label", "My picker");
  await picker.evaluate((element: BushuPicker) => {
    element.removeAttribute("label");
    element.options = {};
  });
  await expect(picker.locator(".bp-kanji")).toHaveCount(120);
  await expect(picker.locator(".bp-chip")).toContainText("さんずい");
  await expect(picker).toHaveAttribute("aria-label", "部品から漢字を探す");
  await picker.evaluate((element) => element.parentElement!.setAttribute("lang", "en-GB"));
  await expect(picker.locator(".bp-chip")).toContainText("water");
  await expect(picker).toHaveAttribute("aria-label", "Find a kanji by its parts");
});
