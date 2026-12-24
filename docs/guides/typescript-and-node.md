---
title: TypeScript and Node
section: how-to
order: 34
description: Look kanji up by their parts on a server, with types and no page.
---

The lookup needs no page. A server can find the kanji that hold every chosen part.

## TypeScript

```ts no-check
import { kanjiForRadicals, radicalForm } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";

const found = kanjiForRadicals(RADKFILE.radicals, ["日", "月"]);
console.log(radicalForm("汁"));
console.log(found.includes("明"));

// @ts-expect-error the chosen parts are a list, not one string of words
const wrong: number = found;
console.log(typeof wrong);
```

## Node

```js no-check
// A server looks kanji up by their parts. No DOM, no browser globals.
import { kanjiForRadicals, radicalForm } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";

const found = kanjiForRadicals(RADKFILE.radicals, ["日", "月"]);
console.log(radicalForm("汁"));
console.log(found.includes("明"));
```
