// The built demo in `site/`, routed to the browser without opening a socket.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Page } from "@playwright/test";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const TYPES: Record<string, string> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".wasm": "application/wasm",
};

/** Serve `site/` at the demo origin in playwright.config.ts. */
export async function serve(page: Page) {
  if (!existsSync(join(site, "index.html")))
    throw new Error("site/ is not built: run `pnpm site` first (`pnpm test:demo` does)");
  await page.route("/**", (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, decodeURIComponent(pathname.endsWith("/") ? `${pathname}index.html` : pathname));
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: TYPES[file.slice(file.lastIndexOf("."))] ?? "application/octet-stream",
    });
  });
}

/** Collect anything the page complains of. */
export function listen(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  return errors;
}

/** Choose the language with the header's picker. */
export async function language(page: Page, code: "en" | "ja") {
  await page.locator("header kazoku-language-picker button.opener").click();
  await page.locator(`header kazoku-language-picker button[data-v="${code}"]`).click();
}

export const at = (id: string) => `[data-testid="${id}"]`;
export const picker = (page: Page) => page.locator(at("picker"));
export const tile = (page: Page, key: string) => page.locator(`${at("picker")} .bp-tile[data-radical="${key}"]`);

/** Open the demo with a query and wait until its picker is drawn; returns what the page complains of. */
export async function open(page: Page, query = "") {
  const errors = listen(page);
  await serve(page);
  await page.goto(`/${query}`);
  await page.waitForSelector(`${at("picker")}[data-ready="true"] .bp-tile`);
  return errors;
}

/** A page holding only what is given, with the element defined from the built package. */
export async function bare(page: Page, html: string, { lang = "en" } = {}) {
  const errors = listen(page);
  await serve(page);
  await page.route("/bare.html", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body>${html}<script type="module" src="/dist/element-define.js"></script></body></html>`,
    }),
  );
  await page.goto("/bare.html");
  return errors;
}
