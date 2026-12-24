---
title: Control the native picker
section: how-to
order: 5
description: Use native mount methods, result limits, callbacks and cleanup.
---

## Keep the mount handle

```ts no-run
import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";
const host=document.createElement("div");
document.body.append(host);
const picker=mountBushu(host,{...await loadBushuData(),chosen:["汁"],limit:60,onChange:detail=>console.log(detail.chosen,detail.matches)});
picker.toggle("田");
picker.select("海");
picker.set({language:"ja",limit:120});
console.log(picker.chosen(),picker.matches().length);
picker.clear();
picker.destroy();
```

`toggle` and `remove` accept keys or supported forms. `阝` selects おおざと (as in 邦). For こざとへん (as in 阡), write `阡`. `toggle` can add a usable part or remove a chosen one. `select(null)` closes the kanji card. `set` updates language, limit, names, strokes or the full `chosen` array. Initial and replacement selections discard unknown or repeated keys and can produce zero matches. Pass custom radical data when mounting.

## Results and lifecycle

The default display limit is 120. `matches()` returns the complete current match array. The `matches` field in an event or callback gives the total count. Names and stroke callbacks are optional. With no explicit language, the picker follows the nearest `lang` attribute. Call `destroy()` when removing the host.
