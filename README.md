<p align="center"><a href="https://johnmorrisdotca.github.io/bushu/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/thumbnail.png" alt="Bushu: the picker's radical tiles with 日 and 月 chosen, and 明 with the other kanji that hold both parts." width="1200"></picture></a></p>

<h1 align="center">Bushu <sub>部首</sub> — Find kanji by their radicals</h1>

<p align="center"><strong>Find a kanji by the parts it is made of, for JavaScript and TypeScript.</strong><br>
Choose the parts you can see, and get every kanji that holds all of them, with the parts that could still narrow the search kept lit and the rest dimmed: the multi-radical lookup that dictionary sites have, as a small package. The 253 radicals and their 6,355 kanji from RADKFILE, the shapes people see (氵 for the 汁 the file keys it by), the names a Japanese school teaches (さんずい, にんべん), the strokes of every kanji, and a radical picker for any page, as a function call or a tag, in English and Japanese. No dependencies.</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/bushu/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/bushu/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/bushu"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/bushu?color=2f5d4a"></a>
  <a href="./NOTICE.md"><img alt="Code MIT; data CC BY-SA 4.0 and CC BY 4.0" src="https://img.shields.io/badge/licence-MIT%20code%2C%20CC%20BY--SA%20data-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/bushu/docs/api/main/index.html"><img alt="0.9 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-0.9%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/bushu#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/bushu/"><strong>Find a kanji →</strong></a> · <a href="https://johnmorrisdotca.github.io/bushu/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/bushu/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/bushu/api.html">API reference</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English: the page header with the language chooser, five cloth patches and the Help switch, the grid of 253 radicals by stroke count on the left with the parts that cannot narrow the search dimmed, and on the right the chosen parts 日 sun and 月 moon, the line &quot;31 kanji hold all of these parts&quot;, the list of those kanji with 明 selected, and the card of 明 with its eight strokes and its two parts" width="600">
</picture>
<br><em>The demo on a desk: 日 and 月 chosen, 31 kanji hold both, 明 opened.</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: the part 氵 chosen with its school name さんずい, the line saying how many kanji hold it, the list of kanji, the card of 海 with its strokes and parts, and the start of the grid of parts under its stroke headings" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em>
</td>
</tr>
</table>

You cannot type a kanji you cannot read, and you cannot look it up by a reading you do not know. But you can see that it has 氵 on the left and 毎 on the right.
Bushu is that lookup: choose the parts, and the kanji that hold all of them are listed, simplest first. It is a package for finding kanji by their parts, and
a picker built from it, which is in [the demo](https://johnmorrisdotca.github.io/bushu/) with nothing to install.

## In 30 seconds

```sh
npm install @johnmorrisdotca/bushu
```

```ts
import { kanjiForRadicals, radicalForm, usableRadicals } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";
import { radicalName } from "@johnmorrisdotca/bushu/names";

const radicals = RADKFILE.radicals;                  // 253 parts, each with every kanji that holds it
kanjiForRadicals(radicals, ["日", "月"]);            // ["厭", "臆", …, "明", …]: the kanji with both parts
usableRadicals(radicals, ["日", "月"]);              // the parts that can still narrow them: dim the others
radicalForm("汁");                                   // "氵": RADKFILE keys a shape by a kanji that holds it
radicalName("汁");                                   // "さんずい": what a school calls it
```

And in a page, the whole picker, with nothing else to set up:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/bushu@1/dist/element-define.js"></script>
<bushu-picker lang="ja" parts="氵 日"></bushu-picker>
```

## Who it is for

- **Kanji dictionaries and study apps** that want a lookup by parts for a reader who cannot type the character, as Jisho and WWWJDIC have, without a server: the data is a plain import and the search is a set intersection.
- **Anyone who needs the decomposition**: which parts is this kanji made of, and which kanji hold this part, in the 6,355 kanji of JIS X 0208, with the shapes and the names of the parts as people see and say them.
- **Pages that want the picker**: the grid by stroke count, the narrowing, the card of a kanji, in English, Japanese and French, as one call or one tag.

## Features

- **Every part narrows.** The matches are the kanji that hold all of the chosen parts, and `usableRadicals` says which other parts still lead anywhere, so a picker can dim the dead ends instead of letting a reader click their way to an empty list.
- **The data is EDRDG's own**: RADKFILE's 253 radicals with their 6,355 kanji, checked against KRADFILE, which lists the same thing from the other side, and rebuilt from the Group's files by a script that records each file's address, date and SHA-256.
- **The shapes people see.** RADKFILE uses JIS X 0208 keys for shapes such as 氵, 扌 and 艹 (汁, 扎 and 艾), with the radical's stroke count beside each key. `radicalForm` gives the shape, and `withCorrectedStrokes` files 舛 under six strokes.
- **The names a school teaches**: さんずい, にんべん, くさかんむり, 228 of the 253, in hiragana, with romaji, an English meaning, the Kangxi number and the position (へん, つくり, かんむり) where Kanji alive supplies it.
- **Radicals by kind**: all 253 are tagged in 26 kinds, such as body parts, water or plants, searchable in English and Japanese.
- **Strokes** for every one of the 6,355 kanji, from KANJIDIC2, to put the matches simplest first.
- **A picker for any page**: `mountBushu` or `<bushu-picker>`. The grid by stroke count, the chosen parts as chips, the matches, and a card for the kanji tapped, with its parts and a Copy button. Parts that cannot narrow are dimmed and cannot be pressed.
- **English, Japanese and French** in the picker's words, and in the radicals' names in English and Japanese, followed from the page's `lang`.
- **Light and dark**, custom properties to set, 44-pixel touch targets, nothing moving when something is chosen, and a layout that fits a phone at 390 pixels.
- **No dependencies**, no network requests (the data is imported, not fetched), and nothing stored outside the page it is in.

### What's in it

Each picture is the real picker, drawn by the package and taken from [the demo](https://johnmorrisdotca.github.io/bushu/) with `pnpm screenshots:readme`, in light and dark.

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/narrowing-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/narrowing-desk-light.webp" alt="The picker with the parts 日 and 月 chosen: the grid of radicals by stroke count, with the parts no remaining kanji holds dimmed and the parts that can still narrow the search in full strength, beside the two chosen parts, the line &quot;31 kanji hold all of these parts&quot; and the list of those kanji" width="400">
</picture>
<br><em><strong>Narrowing.</strong> Every kanji that holds all the chosen parts is listed, and the parts that could not narrow it further are dimmed.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/japanese-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/japanese-desk-light.webp" alt="The picker in Japanese with the part 氵 chosen: the stroke headings in Japanese, the chosen part with its school name さんずい, the line saying how many kanji hold it and that the first 120 are shown, and the list of kanji" width="400">
</picture>
<br><em><strong>In Japanese.</strong> The picker's words and the radicals' names follow the page's <code>lang</code>.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/grid-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/grid-phone-light.webp" alt="The top of the radical grid on a phone with 日 and 月 chosen: the headings 1 stroke, 2 strokes and 3 strokes, each over rows of 44-pixel tiles, the chosen parts filled in and the parts no kanji could join to them dimmed" width="220">
</picture>
<br><em><strong>The grid.</strong> Parts sit under their stroke counts, on tiles a finger can press, and the ones that lead nowhere are dimmed.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/kanji-card-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/kanji-card-phone-light.webp" alt="The card of the kanji 明 on a phone: the kanji in large type, the words Parts of 明 and 8 strokes, a Copy button, and its two parts 日 sun and 月 moon as pressed buttons" width="300">
</picture>
<br><em><strong>A kanji's card.</strong> Its strokes, a Copy button, and the parts it is made of, each of which can be chosen from there.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/matches-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/matches-desk-light.webp" alt="The list of matches for the part 扌 on a desk: a box of kanji, each on its own 44-pixel tile, simplest first, in a list that scrolls" width="300">
</picture>
<br><em><strong>The matches.</strong> Simplest first, in a box that scrolls and stops at 120 unless <code>limit</code> says.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/school-names-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/school-names-desk-light.webp" alt="Three chosen parts drawn as chips: 氵 with its school name さんずい, 扌 with てへん and 日 with ひ, and a Clear button after them" width="400">
</picture>
<br><em><strong>The names a school teaches.</strong> Beside each chosen part, in Japanese; in English, its meaning.</em>
</td>
</tr>
</table>

## Use it in your project

### Install under another name

```sh
npm install kanji@npm:@johnmorrisdotca/bushu
```

```ts no-check
import { radicalForm } from "kanji";
console.log(radicalForm("汁"));
```

### Install

```sh
npm install @johnmorrisdotca/bushu
# or: pnpm add @johnmorrisdotca/bushu
# or: yarn add @johnmorrisdotca/bushu
```

A page with no bundler loads the tag from a CDN (`@1` is the major version):

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/bushu@1/dist/element-define.js"></script>
```

### The lookup, alone

```ts
import { kanjiForRadicals, orderChosen, radicalGroups, radicalsInKanji, usableRadicals, withCorrectedStrokes } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";
import { sortByStrokes } from "@johnmorrisdotca/bushu/strokes";

const radicals = withCorrectedStrokes(RADKFILE.radicals);   // 舛 filed under six strokes
radicalGroups(radicals);                                    // [{ strokes: 1, radicals: ["一", "｜", …] }, …] the grid
const chosen = orderChosen(radicals, ["月", "日"]);         // ["日", "月"], in the grid's order
sortByStrokes(kanjiForRadicals(radicals, chosen));          // the matches, fewest strokes first
radicalsInKanji(radicals, "明").map((part) => part.radical); // ["日", "月"]: what a kanji is made of
```

Nothing is changed in what it is given: every function returns a new value. A function that takes the radicals takes them as an argument, so a page loads
the data only when it asks for it (`import("@johnmorrisdotca/bushu/radkfile")`), and a bundler can leave the rest out.

### A picker in a page

```ts no-run
import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";

const host = document.getElementById("find")!;
const picker = mountBushu(host, { ...(await loadBushuData()), language: "ja" });
host.addEventListener("bushu-pick", (event) => console.log((event as CustomEvent).detail.kanji, (event as CustomEvent).detail.parts));
picker.toggle("氵");   // by its shape or its RADKFILE key (汁): the same part
```

`loadBushuData()` loads the radicals, the names and the strokes. Or hand `mountBushu` only what you want shown: `{ radicals }` alone draws the grid with no names and the matches in dictionary order.

### A tag

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/bushu@1/dist/element-define.js"></script>
<bushu-picker parts="氵 日" limit="40"></bushu-picker>
<script>
  document.querySelector("bushu-picker").addEventListener("bushu-change", (event) => console.log(event.detail.chosen, event.detail.matches));
</script>
```

With a bundler, `import "@johnmorrisdotca/bushu/element/define"` once, in code that runs in the browser, and `<bushu-picker>` is a tag like any other, in a framework: tell the compiler the tag is a custom element, and listen to its events with `addEventListener`. In a
server-rendering framework, import it from a client component, or call `mountBushu` in an effect: the handle it returns has `destroy()`.

### React

```jsx
import { useEffect, useRef } from "react";
import "@johnmorrisdotca/bushu/element/define";

export function KanjiFinder({ onPick }) {
  const tag = useRef(null);
  useEffect(() => {
    const listen = (event) => onPick(event.detail.kanji);
    tag.current.addEventListener("bushu-pick", listen);
    return () => tag.current?.removeEventListener("bushu-pick", listen);
  }, [onPick]);
  return <bushu-picker ref={tag} lang="en" limit="60" />;
}
```

### Vue

```vue
<script setup>
import "@johnmorrisdotca/bushu/element/define";
// vite.config.js: vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "bushu-picker" } } })
const picked = (event) => console.log(event.detail.kanji, event.detail.parts);
</script>

<template>
  <bushu-picker lang="ja" parts="氵" @bushu-pick="picked" />
</template>
```

### Svelte

```svelte
<script>
  import "@johnmorrisdotca/bushu/element/define";
  let kanji = "";
</script>

<bushu-picker lang="en" on:bushu-pick={(event) => (kanji = event.detail.kanji)}></bushu-picker>
<p>{kanji}</p>
```

### Angular

```ts no-check
import { CUSTOM_ELEMENTS_SCHEMA, Component } from "@angular/core";
import "@johnmorrisdotca/bushu/element/define";

@Component({
  selector: "app-finder",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<bushu-picker lang="en" (bushu-pick)="kanji = $any($event).detail.kanji"></bushu-picker> {{ kanji }}`,
})
export class FinderComponent {
  kanji = "";
}
```

### What a page that shows this data says

EDRDG's licence asks that a page showing its data acknowledges the source, and [NOTICE.md](./NOTICE.md) has a line for it. The demo's footer is an example.

### Embed builder

[Build a radical picker](https://johnmorrisdotca.github.io/bushu/builder.html), preview it and copy element, iframe, module, React 19, Vue, Svelte, Angular, HTML or URL code. Choices stay in the URL; the embed reads no storage. `size` selects small (320px), medium (480px) or large (640px), with optional pixel `width`, auto/light/dark `theme` and a spoken `label`. See [the embed guide](docs/embeds.md).

## Examples

`pnpm test:readme` runs the TypeScript and JavaScript examples against the built package and checks lines marked `// =>` against their printed output. Browser-only TypeScript examples are type-checked.

### A page with nothing else

Save this as `kanji.html` and open it. The tag loads its own data and draws the whole picker:

```html
<!doctype html>
<meta charset="utf-8">
<title>Find a kanji</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/bushu@1/dist/element-define.js"></script>
<bushu-picker lang="en" parts="日 月"></bushu-picker>
```

### The kanji that hold every chosen part

```ts
import { kanjiForRadicals, withCorrectedStrokes } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";
import { sortByStrokes } from "@johnmorrisdotca/bushu/strokes";

const radicals = withCorrectedStrokes(RADKFILE.radicals);
const found = kanjiForRadicals(radicals, ["日", "月"]);
console.log(found.length);                       // => 31
console.log(JSON.stringify(sortByStrokes(found).slice(0, 6))); // => ["明","胆","胛","胄","脂","萌"]
```

### Which parts can still help

`usableRadicals` is what dims the grid: the parts that appear in at least one of the kanji left.

```ts
import { usableRadicals, withCorrectedStrokes } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";

const radicals = withCorrectedStrokes(RADKFILE.radicals);
const usable = usableRadicals(radicals, ["日", "月"]);
console.log(usable.size);           // => 48
console.log(usable.has("水"));      // => false
console.log(usableRadicals(radicals, []).size);   // => 253
```

No kanji in the index holds 日, 月 and 水, so a picker dims 水. With an empty selection all parts are usable.

### What a kanji is made of

```ts
import { radicalForm, radicalsInKanji } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";

const parts = radicalsInKanji(RADKFILE.radicals, "海").map((part) => radicalForm(part.radical));
console.log(JSON.stringify(parts));   // => ["𠂉","氵","毋","母"]
```

### The shape and the name of a part

```ts
import { radicalForm } from "@johnmorrisdotca/bushu";
import { radicalName, radicalNameEntry, radicalNameForShape } from "@johnmorrisdotca/bushu/names";

console.log(radicalForm("汁"));        // => 氵
console.log(radicalName("汁"));        // => さんずい
console.log(radicalNameForShape("扌"));   // => てへん
console.log(JSON.stringify(radicalNameEntry("汁"))); // => {"name":"さんずい","romaji":"sanzui","meaning":"water","position":"へん","kangxi":85}
```

### Choose by the shape a reader sees

The lookup takes RADKFILE keys. Convert a display form such as 氵 to its key first. The picker does this automatically. For 阝, preserve the distinction between 邦 and 阡 because each key has its own kanji list.

```ts
import { RADICAL_FORMS, kanjiForRadicals, withCorrectedStrokes } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";

const radicals = withCorrectedStrokes(RADKFILE.radicals);
const keysOfShape = (shape: string) => Object.entries(RADICAL_FORMS).filter(([, form]) => form === shape).map(([key]) => key);

console.log(JSON.stringify(keysOfShape("氵")));                      // => ["汁"]
console.log(kanjiForRadicals(radicals, ["氵"]).length);               // => 0
console.log(kanjiForRadicals(radicals, keysOfShape("氵")).length);    // => 364
console.log(JSON.stringify(keysOfShape("阝")));                      // => ["邦","阡"]
```

### Strokes

```ts
import { sortByStrokes, strokesOf } from "@johnmorrisdotca/bushu/strokes";

console.log(strokesOf("明"), strokesOf("海"));   // => 8 9
console.log(strokesOf("々"));                     // => null
console.log(JSON.stringify(sortByStrokes(["海", "明", "日"])));   // => ["日","明","海"]
```

### A search route that keeps nothing

The data is a plain import, so a server needs no database and no state: the lookup is a set intersection.

```ts
import { kanjiForRadicals, withCorrectedStrokes } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";
import { sortByStrokes } from "@johnmorrisdotca/bushu/strokes";

const radicals = withCorrectedStrokes(RADKFILE.radicals);

/** GET /kanji?parts=日月 answers { count: 31, kanji: ["明", "胆", …] }. */
function handle(url: URL): Response {
  const parts = [...(url.searchParams.get("parts") ?? "")];
  const kanji = parts.length === 0 ? [] : sortByStrokes(kanjiForRadicals(radicals, parts));
  return Response.json({ count: kanji.length, kanji: kanji.slice(0, 50) });
}

const answer = await handle(new URL("https://example.test/kanji?parts=日月")).json();
console.log(answer.count, JSON.stringify(answer.kanji.slice(0, 3)));   // => 31 ["明","胆","胛"]
```

### A picker in a page, listening

```ts no-run
import { loadBushuData, mountBushu, type BushuEventDetail } from "@johnmorrisdotca/bushu/picker";

const host = document.getElementById("find")!;
const picker = mountBushu(host, { ...(await loadBushuData()), language: "en", chosen: ["日"] });
host.addEventListener("bushu-change", (event) => console.log((event as CustomEvent<BushuEventDetail>).detail.matches));
picker.toggle("月");   // the same as a tap on 月
picker.destroy();      // when the page removes it
```

### Load the data only when it is asked for

The radical index is a separate import, so a page that shows it only on a tap can defer loading it.

```ts no-run
const button = document.querySelector("button")!;
button.addEventListener("click", async () => {
  const { RADKFILE } = await import("@johnmorrisdotca/bushu/radkfile");
  const { kanjiForRadicals } = await import("@johnmorrisdotca/bushu");
  console.log(kanjiForRadicals(RADKFILE.radicals, ["口", "木"]).length);
});
```

### A look of your own

```css
bushu-picker { --bp-chosen: #8a1c1c; --bp-chosen-ink: #fff; --bp-surface: #fffdf7; }
```

## The data

| Entry point | What it holds | Made from |
| --- | --- | --- |
| `@johnmorrisdotca/bushu/radkfile` | `RADKFILE.radicals` has all 253 radicals with their strokes and member kanji. `RADKFILE.unicode` maps stand-ins to Unicode forms. `RADKFILE.sources` records the provenance. | RADKFILE and KRADFILE |
| `@johnmorrisdotca/bushu/names` | `radicalName`, `radicalNameEntry`, `radicalNameForShape`, `radicalNameCount` and `RADICAL_NAMES` | Kanji alive |
| `@johnmorrisdotca/bushu/tags` | Radicals by kind of meaning: `TAGS`, `radicalTags`, `findRadicals`. | This package, by hand |
| `@johnmorrisdotca/bushu/strokes` | `strokesOf`, `sortByStrokes` and `KANJI_STROKES`, grouped by count | KANJIDIC2 |

Each is its own entry point, so a page loads only what it uses. Every file of data says what it was made from, at what address, with what SHA-256, and what date the file gave itself, and a test holds
[NOTICE.md](./NOTICE.md) to the same figures. `pnpm data:radkfile` makes the radicals and strokes again from EDRDG's files and `pnpm data:names` the names; both are deterministic.

## Shapes and names

RADKFILE predates Unicode having a character for every radical shape, so for a shape with no character of its own it writes a whole kanji that holds the shape, and
files the radical under the shape's strokes, not the stand-in's. Drawn as written, a picker puts a five-stroke kanji under three strokes and calls it "soup". So the key stays the key
(it is what the index speaks) and anything that **draws** a radical asks `radicalForm(key)` first. These are all 26, held by a test to the code:

| Key | Shape | School name |
| --- | --- | --- |
| `化` | 亻 | にんべん |
| `个` | 𠆢 | ひとやね |
| `并` | 丷 | はちがしら |
| `刈` | 刂 | りっとう |
| `ハ` | 八 | はち |
| `乞` | 𠂉 | (none) |
| `込` | 辶 | しんにょう |
| `汁` | 氵 | さんずい |
| `尚` | ⺌ | しょうかんむり |
| `犯` | 犭 | けものへん |
| `邦` | 阝 | おおざと |
| `阡` | 阝 | こざとへん |
| `忙` | 忄 | りっしんべん |
| `扎` | 扌 | てへん |
| `艾` | 艹 | くさかんむり |
| `ヨ` | 彐 | けいがしら |
| `礼` | 礻 | しめすへん |
| `老` | 耂 | おいかんむり |
| `杰` | 灬 | れっか |
| `初` | 衤 | ころもへん |
| `買` | 罒 | あみがしら |
| `疔` | 疒 | やまいだれ |
| `禹` | 禸 | じゅうのあし |
| `滴` | 啇 | (none) |
| `｜` | 丨 | たてぼう |
| `ノ` | 丿 | の |

(`滴` stands for 啇, the part of 敵, 適 and 摘. 邦 and 阡 are the same shape on the two sides of a character, and RADKFILE keeps two keys because the two kanji lists differ.)
EDRDG lists the same stand-ins, and the Unicode character it means by each (the CJK Radicals Supplement's ⺅ for 化), in `RADKFILE.unicode`. The shapes here are the CJK Unified Ideographs that look the same, which
nearly every font draws; a test holds the two lists to the same stand-ins.

The names are what a Japanese school calls a radical, and are neither a dictionary's English nor a course's mnemonics: 汁 (氵) is さんずい, 扎 (扌) is てへん, 艾 (艹) is くさかんむり.
`radicalName(key)` answers by RADKFILE key, `radicalNameForShape(shape)` by the character a reader sees, and `radicalNameEntry(key)` gives everything: the name, its romaji, an English meaning, where the shape sits and the
Kangxi radical it belongs to. Both 母 and 毋 use なかれ for Kangxi radical 80, with “mother” for 母 and “not” for 毋. 25 of the 253 have no entry in the names table (including 九, 井, 久 and 乞), and the name functions return `null` for those keys.

KRADFILE identifies the key 乞 as U+20089 (𠂉), a two-stroke component seen in 毎. The lookup keeps 乞 as the key, and `strokesOf("乞")` gives three for the whole kanji.
`withCorrectedStrokes` uses KANJIDIC2's six strokes for 舛. The correction is applied on reading, so the source data retains RADKFILE's count.

## Find radicals by kind

Every radical has one or more of 26 kinds, chosen by hand from what it means. `findRadicals` takes a shape, a Japanese name, its romaji, an English meaning, or a kind in English or Japanese, and returns RADKFILE keys for `kanjiForRadicals`. The kinds are this package's own reading, not part of RADKFILE or Kanji alive.

```ts
import { kanjiForRadicals } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";
import { findRadicals, radicalTags } from "@johnmorrisdotca/bushu/tags";

findRadicals("plants"); // ["屮", "艾", "支", "木", ...]
findRadicals("さんずい"); // ["汁"]
radicalTags("汁"); // ["water"]
kanjiForRadicals(RADKFILE.radicals, [findRadicals("雨")[0]!]); // the kanji that hold 雨
```

## The picker

The picker is the entry `@johnmorrisdotca/bushu/picker`, so a server never loads it. `mountBushu(host, options)` draws, into any element:

- the **chosen parts** as chips (a chip takes the part away) with a Clear button, and a line that says how many kanji hold all of them;
- the **matches**, simplest first, a list that scrolls in a box of its own and is cut at `limit` (120) with a line that says to choose another part;
- the **card of a kanji** when one is tapped: the kanji, its strokes, a Copy button and its parts, each of which can be chosen from there;
- the **grid**, under its stroke counts, in which a part that no kanji could join to what is chosen is dimmed and cannot be pressed.

Options: `radicals` (required), `names`, `strokes`, `language`, `limit`, `chosen`, `kanji`, `onChange`, `onPick`. A part may be given by its RADKFILE key or by its shape. The handle has `toggle`, `remove`, `clear`,
`select`, `chosen`, `matches`, `set` and `destroy`. Both `bushu-change` and `bushu-pick` bubble and cross shadow roots with detail `{ chosen, matches, kanji, parts }`.
In event detail, `matches` is the total count. Call `picker.matches()` for the complete array.

### The element

```html
<bushu-picker lang="ja" parts="氵 日" kanji="海" limit="60"></bushu-picker>
```

The element observes `lang`, `parts`, `kanji`, `limit`, `size`, `width`, `theme` and `label`. Set `options` for host data or callbacks. Removing a lookup attribute restores the corresponding host setting or default.
The methods are `toggle(part)`, `clear()` and `select(kanji)`. The `.picker` handle is available after `bushu-load`. See the [embed contract](docs/embeds.md) for option precedence, events and the iframe.
`@johnmorrisdotca/bushu/element/define` registers the default tag. Import `BushuPicker` or `definePicker` from `@johnmorrisdotca/bushu/element` for custom registration. The tag loads its own data when connected unless it has host radicals.

## API

The [documentation](https://johnmorrisdotca.github.io/bushu/docs/) provides paired guides, local search and checked examples. The [API index](https://johnmorrisdotca.github.io/bushu/api.html) retains export anchors.

Every export of every entry point, with its signature and its doc comment, is in the
[API reference](https://johnmorrisdotca.github.io/bushu/api.html), made from the source when the site is built so it cannot fall behind the code.

### Entry points

| Import | What it holds |
| --- | --- |
| `@johnmorrisdotca/bushu` | The lookup and the shapes: `kanjiForRadicals`, `usableRadicals`, `radicalGroups`, `orderChosen`, `radicalsInKanji`, `radicalForm`, `withCorrectedStrokes`. No data and no page. |
| `@johnmorrisdotca/bushu/radkfile` | The data: 253 radicals and their kanji, from RADKFILE and KRADFILE. |
| `@johnmorrisdotca/bushu/names` | The names a school teaches: `radicalName`, `radicalNameEntry`, `radicalNameForShape`, `radicalNameCount`. |
| `@johnmorrisdotca/bushu/strokes` | The strokes of every kanji: `strokesOf`, `sortByStrokes`. |
| `@johnmorrisdotca/bushu/picker` | The picker for a page: `mountBushu`, `loadBushuData`, its words and its style. |
| `@johnmorrisdotca/bushu/element` | The `<bushu-picker>` class alone. |
| `@johnmorrisdotca/bushu/element/define` | Defines the `<bushu-picker>` tag on the page. |

### The calls to learn first

| Call | What it does |
| --- | --- |
| `kanjiForRadicals(radicals, chosen)` | The kanji that hold every chosen part. |
| `usableRadicals(radicals, chosen)` | The parts that can still narrow what is left: the ones a picker leaves lit. |
| `radicalsInKanji(radicals, kanji)` | The parts a kanji is made of. |
| `radicalGroups(radicals)` | The grid: the parts grouped by stroke count, fewest first. |
| `radicalForm(key)` | The shape a person sees for a RADKFILE key (氵 for 汁). |
| `radicalName(key)` | The name in the Kanji alive table (such as さんずい), or `null` for an unnamed key. |
| `sortByStrokes(kanji)` | The kanji, fewest strokes first. |
| `mountBushu(host, options)` | The picker, into any element; the handle has `toggle`, `clear`, `select` and `destroy`. |

## Theming

Nothing here is branded. The picker is coloured by custom properties on `.bushu`, and a page sets only the ones it wants different. It follows the device's light or dark setting; `data-theme="light"` or `"dark"` on `<html>` forces one.

| Property | What it colours | Light | Dark |
| --- | --- | --- | --- |
| `--bp-ink` | text, and the focus ring | `#1f2320` | `#ece8dc` |
| `--bp-muted` | the words under the chosen parts, and the stroke headings | `#6b6f68` | `#a09d93` |
| `--bp-rule` | borders | `#ddd6c6` | `#3a3d38` |
| `--bp-surface` | the boxes | `#fbf8f1` | `#1d201e` |
| `--bp-chosen` | a chosen part, and the kanji whose card is open | `#2f5d4a` | `#6fcf97` |
| `--bp-chosen-ink` | the text on a chosen part | `#f3efe4` | `#14211a` |
| `--bp-accent` | reserved for a warning | `#b5452c` | `#ff8a6b` |

```css
#find { --bp-chosen: #8a1c1c; --bp-chosen-ink: #fff; }
```

The demo's own page is the worked example: its colours are the family's stylesheet, `@johnmorrisdotca/kazoku-ui/family.css`, the same file in every sibling's demo. The picker sets a font stack for Japanese
(Hiragino Sans, Yu Gothic, Noto Sans CJK JP). Shapes such as 𠆢, 𠂉 and ⺌ need a font with those glyphs.

## Limits

All of these are held by tests, and the ones with a name are exported.

| Limit | Value | Where |
| --- | --- | --- |
| Radicals | 253 | `RADKFILE.radicals` |
| Kanji in the index | 6,355, the JIS X 0208 set, none from JIS X 0212 or later | `RADKFILE`, `KANJI_STROKES` |
| Stand-ins drawn as shapes | 26 | `RADICAL_FORMS` |
| Radicals with a school name | 228 of 253 | `radicalNameCount` |
| Matches a picker draws | 120 unless `limit` says | `BUSHU_RESULT_LIMIT` |
| Stroke counts | 1 to 30 for a kanji, 1 to 17 for a radical | `KANJI_STROKES`, `RADKFILE` |

RADKFILE indexes visible components of typical glyphs. Its 253 entries include parts beyond the 214 Kangxi radicals. Coverage is limited to the kanji in JIS X 0208.
The picker displays up to `limit` matches and reports the complete count.

## Accessibility

- **A screen reader hears the picker.** The picker is a labelled group. Every part in the grid is a button with a label that says the shape, its name where a school has one, and its stroke count; a chosen part is `aria-pressed`, and a chip's label says that pressing it takes the part away. Every kanji in the list is a button labelled with the kanji, `aria-pressed` for the one whose card is open.
- **The count is announced.** The line that says how many kanji hold all the chosen parts is a polite live region, so a change is spoken without moving focus.
- **A part that leads nowhere is disabled, not hidden.** It is a real disabled button, so it is skipped by the keyboard, announced as unavailable, and not drawn only by colour: the dimming is the tile's opacity and the browser's own disabled state.
- **The keyboard.** Every control is a native `button`, reached with Tab and pressed with Enter or Space, with a two-pixel focus ring in the text colour. There are no arrow-key shortcuts.
- **Touch targets.** Tiles, chips, the Clear and Copy buttons and the parts on a card are at least 44 pixels square, and the layout fits a phone at 390 pixels.
- **Reduced motion.** Nothing in the picker animates or moves when something is chosen, so there is nothing for `prefers-reduced-motion` to change.
- **Colour.** The picker follows the device's light or dark setting. A chosen part is filled and a dimmed one is faint, and the two are also told apart by their pressed and disabled states. The colour pairs in [Theming](#theming) have not been measured against WCAG contrast ratios.
- **Language.** The picker's controls use its selected language. The displayed character in a result and on its card is marked as Japanese. See [Languages](#languages) for the translation review status.

## Browser and runtime support

The lookup, data and names ship as ES2022 modules. The picker needs a DOM and CSS container queries. It is
played in a real Chromium at a phone's width (with touch) and a desk's, and in WebKit, Safari's engine, at a phone's width. Firefox is not in that run. The element draws in the page's own DOM, with no shadow DOM. The package declares Node 22 and later (`engines`), CI tests 22 and 24, and the packed package is installed and
imported on Linux, macOS and Windows. A Copy button needs the clipboard API, and is silent where there is none.

## Languages

English, Japanese and French, chosen by the `language` option, the host's `lang` or the page's (any `ja-*` or `fr-*` tag), and followed when the page's `lang` changes. The picker's words (`BUSHU_STRINGS`) are in all three. A radical's name is the school's in Japanese and Kanji alive's English meaning in English and in French: Kanji alive has no French, so the meanings are left as the source gives them.
The demo has a chooser of its own, English and Japanese, and takes the browser's language on a first visit; its builder and embed page also offer French. **Japanese and French: included; not yet reviewed by a native reader. Corrections welcome.** Every string is listed beside its English in [docs/strings-ja.md](./docs/strings-ja.md) and [docs/strings-fr.md](./docs/strings-fr.md), and there is an
[issue template](https://github.com/johnmorrisdotca/bushu/issues/new?template=fix-a-translation.md) for fixing one.

## Roadmap

1.0.0 is complete as far as it goes. What is **done**: the lookup, the data and the names, the shapes, the strokes, the picker and the tag, English and Japanese, and a monthly refresh. What is **not**, and could come next:

- Kanji beyond JIS X 0208. The [EDRDG archive](https://www.edrdg.org/pub/Nihongo/) lists Jim Rose's extended decomposition files separately. Broader coverage needs verified redistribution terms and a compatible index.
- A search box beside the grid that finds a radical by its name, in kana, romaji or English, as the dictionary sites have.
- A stroke-count filter on the matches, and a filter on the grid's own stroke counts.
- A font for the handful of shapes (𠆢, ⺌) that some systems lack.
- The Japanese in the picker is written by the author of the package and has not been read by a native reader: corrections are welcome (the issue template says how).

## Architecture

The lookup, generated data and browser picker are explained in the [architecture guide](docs/guides/architecture.md), with the full original source tree and build description preserved there.

## The name

*Bushu* (部首, 「ぶしゅ」) is Japanese for a radical, the part of a kanji that a dictionary files it under. It is written with 部, which
[Wiktionary](https://en.wiktionary.org/wiki/%E9%83%A8) glosses as a section, a part, and 首, which it glosses as a neck, a head or a chief: the head part of a character.
Wiktionary's entry for [部首](https://en.wiktionary.org/wiki/%E9%83%A8%E9%A6%96) gives "radical (of a Chinese character)". (The sources were read on 2026-10-01.) The lookup it names, by several parts at once, is the multi-radical lookup of the dictionary sites.

## Where it comes from, and where it is used

The code is this package's own. The data is not, and the licence of each part is in [NOTICE.md](./NOTICE.md) and at the top of each data file:

- **The radicals, their kanji and the strokes** are RADKFILE, KRADFILE and KANJIDIC2, the property of the Electronic Dictionary Research and Development Group (https://www.edrdg.org/), used under the Creative Commons
  Attribution-ShareAlike 4.0 licence and the Group's conditions (https://www.edrdg.org/edrdg/licence.html). RADKFILE and KRADFILE are by Michael Raine, James Breen and the Group. The data in this package is derived from them and shared under the same licence.
- **The school names of the radicals** are from the radicals table of Kanji alive, by Harumi Hibino Lory and Arno Bosse (University of Chicago, https://kanjialive.com), under the Creative Commons Attribution 4.0 licence. They are changed from the original: matched to RADKFILE's radicals and trimmed.
- **EDRDG asks that its files are kept current**, so the data is made again from the newest files every month by a workflow that opens a branch when they change, and a program built on this package should take the newest release.

Bushu was written for the kanji lookup of UmaKuma, a Japanese study app by the same author. Using it somewhere? [Tell us](https://github.com/johnmorrisdotca/bushu/issues/new?template=add-my-project.md).

### The family

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Bushu is one of forty-three packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games, one engine.
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): world conquest on a real map.

**Games — cards & tiles**

- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): collectible card frames.
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a colour-card shedding game.
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a crossword tile race.
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaires.

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a turning cube, 2×2 to 7×7.
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on many grids.
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a line-joining logic puzzle.

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): small Japanese text tools.
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rockets as drawings and 3D.
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): addresses in seven countries.
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computers, phones and consoles, drawn.
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and months as SVG.
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.

**Emblems & heraldry**

- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.


**This package is Bushu.** The demos of all forty-three share one header and footer, so each links the rest.
<!-- family:end -->

## Development

```sh
pnpm install
pnpm check          # Biome, strict types, build, coverage, packed package and source size
pnpm test:coverage  # run Vitest and check the four coverage floors
pnpm test:package   # pack, install and import it as somebody who installed it would
pnpm test:demo      # Playwright in Chromium and WebKit, with screenshot and axe checks
pnpm docs:check     # typecheck and run the API and guide examples
pnpm docs:site      # build the demo, docs and local search index
pnpm site           # build the demo into site/, as the Pages workflow publishes it
pnpm test:readme    # type-check and run every example in this README against the built package
pnpm screenshots:readme   # build the demo and retake the pictures in docs/images
pnpm data           # make the data again from EDRDG's files and Kanji alive's (needs the network)
```

Biome uses the shared kazoku-ui settings. Vitest checks the package and data parsers against floors for lines, branches, functions and statements. Playwright compares screenshots in the Linux CI image and checks the demo and docs with axe.

Biome は kazoku-ui の共通設定を使います。Vitest はパッケージとデータの解析処理を対象に、行・分岐・関数・文のカバレッジの下限を確認します。Playwright は CI の Linux イメージでスクリーンショットを比較し、デモとドキュメントを axe で検査します。

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). The commands are under [Development](#development).

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A security problem is for the [security policy](./SECURITY.md), not a public issue.

## Changes

See [CHANGELOG.md](./CHANGELOG.md). The latest release is 1.2.0.

## Licence

The code is [MIT](./LICENSE) © John Morris. The data is other people's work, under their own terms: Creative Commons Attribution-ShareAlike 4.0 for the radicals, their kanji and the strokes (the Electronic Dictionary Research and Development Group), and Creative Commons Attribution 4.0 for the
school names (Kanji alive). [NOTICE.md](./NOTICE.md) says which file is which, credits each as its licence asks, and says what that asks of a project that uses it.
