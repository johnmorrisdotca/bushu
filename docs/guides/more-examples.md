---
title: More examples
section: how-to
order: 12
description: Shapes, a search route, events, late loading and styling.
---

## Choose by the shape a reader sees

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

## A search route that keeps nothing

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

## A picker in a page, listening

```ts no-run
import { loadBushuData, mountBushu, type BushuEventDetail } from "@johnmorrisdotca/bushu/picker";

const host = document.getElementById("find")!;
const picker = mountBushu(host, { ...(await loadBushuData()), language: "en", chosen: ["日"] });
host.addEventListener("bushu-change", (event) => console.log((event as CustomEvent<BushuEventDetail>).detail.matches));
picker.toggle("月");   // the same as a tap on 月
picker.destroy();      // when the page removes it
```

## Load the data only when it is asked for

The radical index is a separate import, so a page that shows it only on a tap can defer loading it.

```ts no-run
const button = document.querySelector("button")!;
button.addEventListener("click", async () => {
  const { RADKFILE } = await import("@johnmorrisdotca/bushu/radkfile");
  const { kanjiForRadicals } = await import("@johnmorrisdotca/bushu");
  console.log(kanjiForRadicals(RADKFILE.radicals, ["口", "木"]).length);
});
```

## A look of your own

```css
bushu-picker { --bp-chosen: #8a1c1c; --bp-chosen-ink: #fff; --bp-surface: #fffdf7; }
```
