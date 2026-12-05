---
title: Group parts and sort kanji by strokes
section: how-to
order: 4
description: Apply the correction for 舛 and distinguish part counts from kanji stroke counts.
---

## Correct radical counts at the boundary

```ts
import { withCorrectedStrokes, radicalGroups, radicalStrokes } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";
console.log(radicalStrokes("乞",2),radicalStrokes("舛",7));
console.log(radicalGroups(withCorrectedStrokes(RADKFILE.radicals)).map(group=>group.strokes));
```

The raw data retains RADKFILE’s counts. KRADFILE identifies the key 乞 as 𠂉, which stays in the two-stroke group. The correction table uses six strokes for 舛. `withCorrectedStrokes` returns new entries in the same order.

## Sort character results

```ts
import { strokesOf, sortByStrokes } from "@johnmorrisdotca/bushu/strokes";
console.log(strokesOf("海"),strokesOf("𠀀"),sortByStrokes(["海","一","水"]));
```

Kanji stroke counts come from the bundled KANJIDIC2-derived index. `strokesOf` returns null outside that index. Equal counts preserve the supplied order, and unknown characters sort last. The returned array is new.
