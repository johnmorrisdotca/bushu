// Builds the static demo for GitHub Pages into ./site: demo/index.html with the family's header and footer written in,
// the family's stylesheet, Bushu's own, the page's script and the compiled library beside it.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { API_CSS, apiPage } from "./api.ts";
import { type PackageJson, publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "bushu";
const ALT =
  "Bushu: the picker's radical tiles with 日 and 月 chosen, and 明 with the other kanji that hold both parts.";
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Ctext x='50' y='70' font-size='60' text-anchor='middle' fill='%23f3efe4'%3E部%3C/text%3E%3C/svg%3E";

const names = { name: "Bushu 部首", nameJa: "部首 Bushu" };
/** The header line of a page: the package's name and what the page shows. */
const headerOf = (what: string, whatJa: string, description: string, descriptionJa: string) =>
  pageHeaderHtml({
    en: { name: names.name, what, description },
    ja: { name: names.nameJa, what: whatJa, description: descriptionJa },
  });
const credits = pageCreditsHtml(
  {
    en: [
      "The lookup and the picker are the Bushu package's own (MIT). The data is RADKFILE and KANJIDIC2 (EDRDG, CC BY-SA 4.0) and Kanji alive (CC BY 4.0).",
    ],
    ja: [
      "検索と選択画面は Bushu パッケージ（MIT）です。データは RADKFILE と KANJIDIC2（EDRDG、CC BY-SA 4.0）、Kanji alive（CC BY 4.0）を使っています。",
    ],
  },
  { href: "https://github.com/johnmorrisdotca/bushu/blob/main/NOTICE.md" },
);
const links = [
  { href: "docs/index.html", say: "pageDocs" },
  { href: "api.html", say: "pageApi" },
];
const scripts = `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>`;
const head = `${familyHead({
  id,
  title: "Bushu 部首 — Find kanji by their radicals",
  description:
    "Find a kanji by the parts you can see in it: choose parts from a grid of radicals by stroke count, and see every kanji that holds them all, with the parts that can no longer help dimmed. Names in English and the Japanese school names, free and open source, in English and Japanese.",
  ogTitle: "Bushu radical lookup",
  ogDescription:
    "Choose the parts you can see, and find the kanji. The multi-radical lookup, in a small open-source package.",
})}
    ${thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")) as PackageJson, { alt: ALT })}
    <link rel="icon" href="${ICON}" />
    <link rel="icon" href="${ICON}" />`;
const parts = {
  header: familyHeader({ id, links }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: scripts,
};
const page = readFileSync("demo/index.html", "utf8")
  .replace("<!--family:head-->", () => head)
  .replace("<!--frame:header-->", () =>
    headerOf(
      "Radical picker",
      "部首検索",
      "Find a kanji by the parts you can see in it.",
      "漢字の中に見える部品から、その漢字を探します。",
    ),
  )
  .replace("<!--frame:credits-->", () => credits)
  .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key: keyof typeof parts) => parts[key]);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
cpSync("dist", "site/dist", { recursive: true });
// The docs generator copies this stylesheet, so the demo and the docs share the same light-mode contrast.
const familyCss = readFileSync(familyCssPath(), "utf8");
writeFileSync(
  "site/family.css",
  `${familyCss}
:root { --muted: #656861; }
kazoku-page-header { margin-bottom: 12px; }
@media (max-width: 999px) { header .intro { flex-basis: 100%; } }
.card { margin-top: 24px; border: 1px solid var(--rule); border-radius: var(--radius); background: var(--surface); }
.card h2 { font-size: 1.05rem; }
.card p { color: var(--muted); font-size: 0.9rem; }
.card ~ kazoku-page-credits { display: block; margin-top: 24px; }
.embed-options { display: grid; gap: 8px; }
.embed-options fieldset { min-inline-size: 0; margin: 0; }
`,
);
writeFileSync("site/index.html", page);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The family header's language picker, theme switch and Menu, as one small module for every page of the site (the demo, the builder, the API reference and the docs).
await build({
  stdin: {
    contents:
      'import "@johnmorrisdotca/kazoku-ui/language-picker/define";\nimport "@johnmorrisdotca/kazoku-ui/theme-switch/define";\nimport "@johnmorrisdotca/kazoku-ui/menu/define";\n',
    resolveDir: join(dirname(fileURLToPath(import.meta.url)), ".."),
  },
  outfile: "site/kazoku-parts.js",
  bundle: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync(
  "site/api.html",
  apiPage({
    id,
    name: "Bushu",
    icon: ICON,
    header: headerOf(
      "API reference",
      "API リファレンス（英語）",
      "Every export of the Bushu package, with its signature and its documentation.",
      "Bushu パッケージのすべてのエクスポートを、シグネチャとドキュメントつきで載せています。",
    ),
    credits,
  }),
);
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  builderHead: familyHead({
    id,
    title: "Bushu 部首 — Find kanji by their radicals",
    description: "Choose kanji radicals, preview a picker and copy its embed code.",
  }),
  builderHeader: familyHeader({ id, links: [{ href: "./", say: "toGallery" }, ...links] }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: scripts,
};
writeFileSync(
  "site/builder.html",
  readFileSync("demo/builder.html", "utf8")
    .replace("<!--family:head-->", () => builderParts.builderHead)
    .replace("<!--frame:header-->", () =>
      headerOf(
        "Embed builder",
        "埋め込みコードの作成",
        "Choose radicals and a kanji, then copy the embed code.",
        "部首と漢字を選んで、埋め込み用のコードをコピーできます。",
      ),
    )
    .replace("<!--frame:credits-->", () => credits)
    .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key: keyof typeof builderParts) => builderParts[key]),
);
// The page made to sit in another site's iframe has the credit line in its small form.
const embedCredits = pageCreditsHtml(
  {
    en: ["RADKFILE, KANJIDIC2 (EDRDG, CC BY-SA 4.0) and Kanji alive (CC BY 4.0). Bushu (MIT)."],
    ja: ["RADKFILE・KANJIDIC2（EDRDG、CC BY-SA 4.0）、Kanji alive（CC BY 4.0）。Bushu（MIT）。"],
  },
  { href: "https://johnmorrisdotca.github.io/bushu/", embed: true },
);
writeFileSync(
  "site/embed/index.html",
  readFileSync("demo/embed/index.html", "utf8").replace("<!--frame:credits-->", () => embedCredits),
);

const bundle = (options: Parameters<typeof build>[0]) =>
  build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: {
    contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n',
    resolveDir: join(dirname(fileURLToPath(import.meta.url)), ".."),
  },
  outfile: "site/page-frame.js",
});
// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this package's choices and code.
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/embed-panel.js", external: ["./dist/*"] });
