---
title: Embed a radical picker
section: how-to
order: 7
description: Choose the native element, frame or host mount and preserve event boundaries.
---

## Start with the builder

The builder previews the native picker with its initial radicals/kanji, language and size. It outputs version-pinned iframe, custom-element, module and framework formats. Display configuration belongs in the embed setup; custom radical data and host callbacks belong in the host options.

```ts no-run
import "@johnmorrisdotca/bushu/element/define";
import { BushuPicker } from "@johnmorrisdotca/bushu/element";
const picker=new BushuPicker();
picker.setAttribute("parts","汁 田");
picker.setAttribute("lang","ja");
document.body.append(picker);
console.log(picker.tagName,picker.getAttribute("parts"));
picker.remove();
```

## Events, registration and links

Use `bushu-change` when parts change and `bushu-pick` when a kanji card opens. Both carry the chosen keys, total match count, open kanji and its parts. Use `bushu-load` to wait for `picker` and `bushu-error` to handle a failed load. Verify a frame message’s origin and source before accepting it. See the [full embed contract](../embeds.md).

Lookup attributes override host options. Remove an attribute to restore the host setting or default. Set `parts=""` to explicitly clear the selection. In `parts`, `阝` selects おおざと (as in 邦). For こざとへん (as in 阡), write `阡`. Use `definePicker` from `/element` for a custom tag. Import `/element/define` for the standard tag.
