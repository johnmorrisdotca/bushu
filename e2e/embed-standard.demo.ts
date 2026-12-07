import { expect, test } from "@playwright/test";
import type { BushuPicker } from "../src/element.ts";
import type { BushuEventDetail } from "../src/picker.ts";
import { serve } from "./demo.ts";

declare global {
  interface Window {
    messages: { type: string }[];
  }
}

test("the shared builder covers picker options and every format in Japanese", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await serve(page);
  await page.goto("http://bushu.test/builder.html?lang=ja");
  await expect(page.locator("#bld-stage .bp-tile").first()).toBeVisible();
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  await expect(page.locator("#bld-copy")).toHaveText("コードをコピー");
  await page.locator('#bld-makers [data-maker="picker"]').click();
  for (const format of ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"]) {
    await page.locator(`#bld-formats [data-format="${format}"]`).click();
    await expect(page.locator("#bld-code")).not.toHaveText("");
  }
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => globalThis.document.documentElement.scrollWidth <= globalThis.innerWidth)).toBe(
    true,
  );
});
test("reflected choices and host callbacks preserve the mounted picker", async ({ page }) => {
  await serve(page);
  await page.goto("http://bushu.test/embed/?parts=氵%20日&size=small&theme=dark&label=%3Cimg%3E");
  const picker = page.locator("bushu-picker");
  await expect(picker.locator(".bp-tile").first()).toBeVisible();
  await expect(picker).toHaveAttribute("aria-label", "<img>");
  const result = await picker.evaluate(async (element: BushuPicker) => {
    const url = "../dist/element.js";
    const { definePicker } = (await import(url)) as typeof import("../src/element.ts");
    definePicker("article-radicals");
    definePicker("article-radicals");
    const mount = element.picker!;
    const before = mount.chosen();
    element.options = { onChange: () => {} };
    element.limit = 30;
    element.theme = "light";
    return {
      same: element.picker === mount,
      before,
      after: mount.chosen(),
      width: element.style.width,
      limit: element.getAttribute("limit"),
    };
  });
  expect(result.same).toBe(true);
  expect(result.after).toEqual(result.before);
  expect(result.width).toBe("320px");
  expect(result.limit).toBe("30");
  expect(await picker.locator("img").count()).toBe(0);
});
test("picker events cross shadow roots, and theme and labels remain per element", async ({ page }) => {
  await serve(page);
  await page.goto("http://bushu.test/embed/?parts=氵&theme=dark&label=Mine");
  await expect(page.locator(".bp-tile").first()).toBeVisible();
  const result = await page.evaluate(async () => {
    const host = globalThis.document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    globalThis.document.body.append(host);
    const picker = globalThis.document.createElement("bushu-picker") as BushuPicker;
    picker.theme = "light";
    picker.lang = "ja";
    picker.label = "Article";
    shadow.append(picker);
    await new Promise((resolve) => picker.addEventListener("bushu-load", resolve, { once: true }));
    const change = new Promise((resolve) =>
      globalThis.document.addEventListener(
        "bushu-change",
        (e) =>
          resolve({
            composed: e.composed,
            bubbles: e.bubbles,
            detail: JSON.parse(JSON.stringify((e as CustomEvent<BushuEventDetail>).detail)) as unknown,
          }),
        { once: true },
      ),
    );
    picker.toggle("氵");
    const event = await change;
    const light = globalThis.getComputedStyle(picker).getPropertyValue("--bp-ink").trim();
    picker.lang = "en";
    const label = picker.getAttribute("aria-label");
    picker.label = null;
    return {
      event,
      light,
      label,
      native: picker.getAttribute("aria-label"),
      shadowStyle: shadow.querySelector("style") !== null,
    };
  });
  expect(result.event).toMatchObject({ composed: true, bubbles: true });
  expect(result.light).toBe("#1f2320");
  expect(result.label).toBe("Article");
  expect(result.native).not.toBe("Article");
  expect(result.shadowStyle).toBe(true);
});
test("a copied iframe forwards structured events and fits a narrow article", async ({ page }) => {
  await serve(page);
  await page.goto("http://bushu.test/builder.html?lang=en");
  await expect(page.locator("#bld-stage .bp-tile").first()).toBeVisible();
  await page.locator('#bld-formats [data-format="iframe"]').click();
  const code = (await page.locator("#bld-code").textContent())!
    .replaceAll("https://johnmorrisdotca.github.io/bushu/", "http://bushu.test/")
    .replace('loading="lazy"', "");
  await page.route("http://article.test/", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<style>body{margin:0;width:320px}</style><script>window.messages=[];addEventListener('message',e=>messages.push(e.data));</script>${code}`,
    }),
  );
  await page.goto("http://article.test/");
  await expect(page.frameLocator("iframe").locator(".bp-tile").first()).toBeVisible();
  await page.frameLocator("iframe").locator('.bp-tile[data-radical="汁"]').click();
  await expect
    .poll(() =>
      page.evaluate(() => {
        return window.messages.some((message) => message.type === "bushu-change");
      }),
    )
    .toBe(true);
  const frame = page.frames().find((f) => f.url().includes("bushu.test/embed/"));
  expect(
    await frame!.evaluate(
      () =>
        globalThis.document.documentElement.scrollHeight <= globalThis.innerHeight &&
        globalThis.document.documentElement.scrollWidth <= globalThis.innerWidth &&
        globalThis.localStorage.length === 0,
    ),
  ).toBe(true);
  await page.goto("http://bushu.test/embed/?parts=%3Cscript%3E&kanji=bad&limit=-1&width=Infinity&theme=bad");
  await expect(page.locator(".bp-tile").first()).toBeVisible();
  await expect(page.locator("bushu-picker")).not.toHaveAttribute("parts", /.*/);
  await expect(page.locator("bushu-picker")).not.toHaveAttribute("kanji", /.*/);
});
