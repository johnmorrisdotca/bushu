---
title: TypeScript と Node
section: how-to
order: 34
description: ページのないサーバーで、型を使いながら部品から漢字を探します。
---

検索の部分はページがなくても使えます。サーバーで、選んだ部品をすべて含む漢字を探せます。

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
