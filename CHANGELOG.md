# Changelog

All notable changes to this project are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.5.2] - 2026-12-28

- The demo and the docs site have the family's new header, tabs, buttons and footer, from Kazoku UI 2.1. / デモとドキュメントサイトのヘッダー、タブ、ボタン、フッターを、Kazoku UI 2.1 の新しいものにしました。

## [1.5.1] - 2026-12-25

### Added

- The demo has "Put it in your page" with the family's panel, a header naming the page and a credit line, and the embed page shows the data's sources.
  デモに「自分のページに入れる」、ページ名が分かる見出し、クレジットの行を追加しました。埋め込み用のページにもデータの出典を表示します。
- Guides for a plain page, an iframe, Vite and webpack, React, Vue, Svelte and Angular, and TypeScript and Node, in English and Japanese. Every example in them is built and run.
  HTMLだけのページ、iframe、Vite と webpack、React・Vue・Svelte・Angular、TypeScript と Node のガイドを、英語と日本語で追加しました。載せた例はすべてビルドして動作を確認しています。

### Changed

- The site has a site map, so search engines can find every page.
  サイトマップを追加し、検索エンジンがすべてのページを見つけられるようにしました。

### Fixed

- The demo's code for こざとへん (阡) now selects it, not おおざと, which has the same shape.
  デモでこざとへん（阡）を選ぶと、コピー用のコードでもこざとへんが選ばれるようになりました。以前は同じ形のおおざとになっていました。
- The tag follows `data-theme` on the page, and `theme="light"` stays light on a dark page or device.
  タグがページの `data-theme` に従うようになりました。また、`theme="light"` は暗いページや端末でも明るいままになります。
- `mountBushu` inside a shadow root now has its style, and `ensureBushuStyle` also takes a shadow root.
  シャドウルートの中の `mountBushu` にもスタイルが付き、`ensureBushuStyle` にシャドウルートも渡せます。
- Properties set on the tag before it is registered are no longer lost.
  タグの登録前に設定したプロパティが失われないようになりました。
- The picker leaves a label and role you gave its element, and `destroy` removes only its own.
  要素に付けたラベルと role を上書きせず、`destroy` は選択画面が付けたものだけを外します。
- Keyboard focus stays in the picker when a chosen part is taken away.
  選んだ部品をはずしても、キーボードのフォーカスが選択画面の中に残ります。
- The position of the enclosing radicals, such as もんがまえ, is now かまえ instead of the radical's own name.
  もんがまえ などの部首の「位置」が、それぞれの部首名ではなく「かまえ」になりました。
- 西 now means "west", the meaning of its name にし, instead of "cover".
  西 の意味が、読み「にし」に合わせて「cover」ではなく「west」になりました。
- An empty kanji closes the card instead of showing a not-in-the-index message.
  漢字に空文字を指定すると、「索引にありません」と表示せずにカードを閉じます。
- An unknown `language` shows English instead of throwing an error.
  対応していない `language` を指定しても、エラーにならず英語で表示します。
- The demo's embed page accepts ｜ in `parts`, and saved settings it cannot read no longer stop the page.
  埋め込みページの `parts` で ｜ が使えるようになり、読み込めない保存済みの設定があっても、ページが止まらなくなりました。

## [1.5.0] - 2026-12-23

### Added

- Radicals by kind of meaning, in a new entry, `/tags`: 26 kinds in English and Japanese (`TAGS`), the kinds of each radical (`radicalTags`), and `findRadicals`, which finds radicals by shape, name, meaning or kind. The other entries are unchanged.
  意味の種類で部首を探せるようになりました。新しい入口 `/tags` に、英語と日本語の 26 種類（`TAGS`）、各部首の種類（`radicalTags`）、形・名前・意味・種類で探す `findRadicals` があります。他の入口は変わりません。

### Changed

- The README is in English and Japanese, and the longer explanations have moved into guides in both languages.
  README を英語と日本語にし、詳しい説明を英語と日本語のガイドに移しました。

## [1.4.0] - 2026-12-15

### Added

- French: the picker's words (`BUSHU_STRINGS.fr`), chosen by `language: "fr"` or `lang="fr"`. The picker now reads any `fr-*` tag as French. A radical's name in French is Kanji alive's English meaning, which has no French. New review list `docs/strings-fr.md`, held by `src/docs.test.ts`. The builder and embed page offer French.
  フランス語を追加しました。部首選択の言葉を `language: "fr"` または `lang="fr"` で切り替えられます。`fr-*` の言語タグもフランス語として扱います。部首の名前は、出典の Kanji alive にフランス語がないため英語の意味のままです。確認用の一覧は `docs/strings-fr.md` で、ビルダーと埋め込みページでも選べます。

### Changed

- Repository scripts and their tests now use TypeScript with Node's built-in type stripping.
  リポジトリのスクリプトとそのテストを TypeScript に移行し、Node 標準の型除去を使うようにしました。
- Development uses the published Biome configuration and pnpm 10.34.10. The checks enforce Vitest coverage floors and run Playwright screenshots and axe scans in CI.
  開発には公開された Biome の共通設定と pnpm 10.34.10 を使います。Vitest ではカバレッジの下限を確認し、CI では Playwright によるスクリーンショットの比較と axe による検査を行います。

## [1.3.0] - 2026-12-06
A minor version: one radical gains a name and one key's shape and stroke count are corrected. These are the only lookup results that differ from 1.2.0; the index (`RADKFILE`, `KANJI_STROKES`) is byte for byte the same.

### Added

- `radicalName("母")` is なかれ (`nakare`), with the gloss "mother" and Kangxi number 80, from Kanji alive's ⽏ row; it was null. 228 of the 253 radicals have a name.

### Fixed

- The RADKFILE key 乞 stands for the two-stroke component 𠂉, as KRADFILE has it. `radicalForm("乞")` is now 𠂉 (it was 乞), `isRadicalStandIn("乞")` is true, and `radicalStrokes("乞", 2)` and `withCorrectedStrokes` give 2 (they gave 3); `RADKFILE_STROKE_CORRECTIONS` no longer has 乞. The kanji 乞 is still three strokes in `KANJI_STROKES`. The correction for 舛 (six strokes) is unchanged.

### Changed

- The installed-package check covers the form 𠂉, the stroke counts of 乞 and 舛, and the name for 母.

## [1.2.0] - 2026-12-06
A minor version: the picker and its element follow their settings more faithfully, and the stroke counts are checked again. Nothing that 1.1.2 gave is taken away.

### Added

- The picker's `set` also takes `chosen`, to replace the selected parts at once (one `bushu-change` when they differ).
- The README opens with the package's thumbnail, and the demo carries it as its link preview (og:image) and publishes the card, a dark card and an icon on Pages at `thumbnail.png`, `thumbnail-dark.png` and `icon.png`.

### Changed

- Checked all 6,355 stroke counts against EDRDG's KANJIDIC2 database 2026-339 (2026-12-05). The stroke counts and radical memberships are unchanged.
- Updated the picker and embed guides and checked the printed output in the README's lookup examples.

### Fixed

- Keep chosen parts in the displayed stroke-group order and look up parts for one whole Unicode character at a time.
- Apply initial and updated picker selections consistently, including repeated keys or display forms and selections with no matches.
- Follow inherited language changes, refresh the picker's accessible name, and restore element defaults when attributes or metadata overrides are removed.
- Complete the Japanese picker strings, localize load failures and apply the interface language to result button labels.
- Keep keyboard focus on the result button when it opens a kanji card.
- Apply the usual form, count and name fallbacks to unknown keys that share a name with an object property.

## [1.1.2] - 2026-11-02

The stroke counts are checked against EDRDG's newest KANJIDIC2 (database 2026-305, 2026-11-01; they were from 2026-274, 2026-10-01). Nothing a player sees has changed.

### Changed

- **No stroke count, radical or kanji changed.** KANJIDIC2's database version, date and SHA-256 are recorded in `src/data/strokes.data.ts` and `NOTICE.md`. RADKFILE and KRADFILE are the same files as before (same SHA-256), so `radkfile.data.ts` and `names.data.ts` are untouched.

## [1.1.1] - 2026-10-31

### Changed

- Biome replaces ESLint as the formatter and linter, with the family's shared settings in `scripts/biome-family.json`; `pnpm lint` checks formatting too, and `pnpm format` applies it. The code is formatted once to 120 columns. Nothing a user of the package sees has changed.
- `pnpm check` also holds every source file to at most 500 lines of code (`scripts/check-size.mjs`; blank lines, comments, tests and data files are not counted). TypeScript targets ES2022, treats an indexed read as possibly missing, and refuses switch fallthrough and unmarked overrides.

### Fixed

- The issue chooser's security link shows again: an unquoted colon had made `.github/ISSUE_TEMPLATE/config.yml` invalid YAML.

## [1.1.0] - 2026-10-14

The picker is a custom element with the family's standard embed attributes and a shared builder, and the package has an English and Japanese documentation site with a checked example for every export. The search, the indexes, the names and the stroke counts are unchanged.

### Added

- Add the bilingual documentation site, checked public examples, paired guides, local search and machine-readable pages.
- Add the shared embed builder, validated iframe route, reflected presentation options and host data/callback options. Preserve picker methods and lazy data loading; native events now cross shadow roots.
- Share a package-independent embed builder for option controls, preview adapters, code tabs and shareable links.

### Changed

- The API link in the header reads "API" in English, so that the header takes the same number of rows in English and in Japanese on a phone, as the demo's test of a language change asks.
- Synchronize documentation tooling for repository layouts, generated type references, Node entry points and repository-specific README links.
- Keep complete resource catalogues on the documentation entry index and the active resource beside core navigation; render valid default imports in HTML and Markdown.
- Group the package family by kind, alphabetize each group, and include the geography packages and REST in Pieces in the shared footer and README.
- Update the shared family description for addresses in all seven supported countries, including France and Germany.

## [1.0.2] - 2026-10-06

Nothing that was exported has changed. The README is the family's one layout, in full.

### Added

- The README has a picture of the picker on a desk and on a phone, in light and dark, taken from the demo by `pnpm screenshots:readme` (the pictures are in `docs/images/` and are not in the package), a picture for each part of the picker, an Examples section of eleven examples that run, and an Accessibility section.
- `pnpm test:readme` type-checks and runs every TypeScript and JavaScript example in the README against the built package, as a job of its own in CI; `src/readme.test.js` holds the README to the family's standard (sections in order, languages on code fences, pictures with alt text and a caption, no marketing words, version pins) in `pnpm check`; `pnpm test:package` fails if a picture or anything under `docs/` is in the packed package.

### Changed

- Repository only: the package and everything it exports are unchanged. `CONTRIBUTING.md` is the family's one text with a section of its own for Bushu, held to the master in johnmorrisdotca/.github by `src/family.test.js`; `ci.yml` and `pages.yml` are the family's one text (`pnpm check`, the demo, and the package on Linux, macOS and Windows), and any jobs of the package's own after them.

### Fixed

- The API reference page wraps a long entry path instead of running about 2 px wider than a 360 px screen. Nothing the package exports has changed.

## [1.0.1] - 2026-10-05

Nothing that was exported has changed.

### Added

- A test holds every `@johnmorrisdotca/bushu@N` version pin in the README to this package's major version.

### Changed

- The family's list, in the README and in the demo's footer, names all twenty-four packages, Karakuri and Houseki included.
- The npm description is one sentence of 250 characters or fewer, so npm and its search show it whole; it is also the repository's About text. `homepage` is the demo site and `author` is `"John Morris"`, the same in every package.
- The GitHub Actions workflows use the current versions of the actions (checkout 7, setup-node 7, pnpm/action-setup 6; configure-pages 6, upload-pages-artifact 5 and deploy-pages 5 for Pages), which clears GitHub's Node 20 deprecation warning.

## [1.0.0] - 2026-10-01

The first release.

- **The lookup** (`@johnmorrisdotca/bushu`): `kanjiForRadicals` (the kanji that hold every chosen part), `usableRadicals` (the parts that can still narrow them, for dimming the rest), `radicalGroups` (the grid by stroke count),
  `orderChosen` and `radicalsInKanji` (what a kanji is made of), over radicals handed in as an argument, each returning new values.
- **The shapes**: `radicalForm` turns RADKFILE's 25 stand-in keys (汁, 扎, 艾 and the rest) into the shapes people see (氵, 扌, 艹), `RADICAL_FORMS` is the table, and `withCorrectedStrokes` files 乞 and 舛 under the strokes they have, which RADKFILE gets wrong.
- **`@johnmorrisdotca/bushu/radkfile`**: the 253 radicals of RADKFILE with their 6,355 kanji, checked against KRADFILE, with EDRDG's own list of the Unicode characters for its stand-ins and the address, date and SHA-256 of each file it was made from.
- **`@johnmorrisdotca/bushu/names`**: the names a Japanese school teaches for 227 of the radicals (さんずい, にんべん, くさかんむり), with romaji, an English meaning, the position and the Kangxi number, from Kanji alive (CC BY 4.0).
- **`@johnmorrisdotca/bushu/strokes`**: the strokes of every one of the 6,355 kanji, from KANJIDIC2, and `sortByStrokes`.
- **`@johnmorrisdotca/bushu/picker`**: `mountBushu` draws the grid of parts by stroke count, the chosen parts, the matches and the card of a kanji into any element, with dimming of the parts that cannot help, English and Japanese words, light and dark, and the events `bushu-change` and `bushu-pick`.
- **`<bushu-picker>`** (`/element`, `/element/define`): the same in a tag, which loads its own data.
- **The data is made by scripts, never by hand**: `scripts/build-data.mjs` (RADKFILE, KRADFILE, KANJIDIC2) and `scripts/build-names.ts` (Kanji alive, from one pinned commit), deterministic, with each file's SHA-256 recorded. A monthly workflow, as EDRDG's licence asks, fetches the files again and leaves a branch when they change.
- The demo has the picker, a choice of order, names, the most matches shown and a box to open the parts of a kanji, the family's Help switch and cloth patches, and browser tests (`pnpm test:demo`) in Chromium and WebKit at a phone's width and a desk's.
