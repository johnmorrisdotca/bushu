---
title: Using Bushu in a project
section: how-to
order: 11
description: The lookup alone, a mounted picker, the tag and Angular.
---

## The lookup, alone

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

## A picker in a page

```ts no-run
import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";

const host = document.getElementById("find")!;
const picker = mountBushu(host, { ...(await loadBushuData()), language: "ja" });
host.addEventListener("bushu-pick", (event) => console.log((event as CustomEvent).detail.kanji, (event as CustomEvent).detail.parts));
picker.toggle("氵");   // by its shape or its RADKFILE key (汁): the same part
```

`loadBushuData()` loads the radicals, the names and the strokes. Or hand `mountBushu` only what you want shown: `{ radicals }` alone draws the grid with no names and the matches in dictionary order.

## A tag

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/bushu@1/dist/element-define.js"></script>
<bushu-picker parts="氵 日" limit="40"></bushu-picker>
<script>
  document.querySelector("bushu-picker").addEventListener("bushu-change", (event) => console.log(event.detail.chosen, event.detail.matches));
</script>
```

With a bundler, `import "@johnmorrisdotca/bushu/element/define"` once, in code that runs in the browser, and `<bushu-picker>` is a tag like any other, in a framework: tell the compiler the tag is a custom element, and listen to its events with `addEventListener`. In a
server-rendering framework, import it from a client component, or call `mountBushu` in an effect: the handle it returns has `destroy()`.

## Angular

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
