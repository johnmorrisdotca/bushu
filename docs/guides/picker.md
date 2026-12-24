---
title: The picker and its element
section: how-to
order: 15
description: Options, methods, events and attributes.
---

## The picker

The picker is the entry `@johnmorrisdotca/bushu/picker`, so a server never loads it. `mountBushu(host, options)` draws, into any element:

- the **chosen parts** as chips (a chip takes the part away) with a Clear button, and a line that says how many kanji hold all of them;
- the **matches**, simplest first, a list that scrolls in a box of its own and is cut at `limit` (120) with a line that says to choose another part;
- the **card of a kanji** when one is tapped: the kanji, its strokes, a Copy button and its parts, each of which can be chosen from there;
- the **grid**, under its stroke counts, in which a part that no kanji could join to what is chosen is dimmed and cannot be pressed.

Options: `radicals` (required), `names`, `strokes`, `language`, `limit`, `chosen`, `kanji`, `onChange`, `onPick`. A part may be given by its RADKFILE key or by its shape. `阝` selects おおざと (as in 邦). For こざとへん (as in 阡), write `阡`. The handle has `toggle`, `remove`, `clear`,
`select`, `chosen`, `matches`, `set` and `destroy`. Both `bushu-change` and `bushu-pick` bubble and cross shadow roots with detail `{ chosen, matches, kanji, parts }`.
In event detail, `matches` is the total count. Call `picker.matches()` for the complete array.

## The element

```html
<bushu-picker lang="ja" parts="氵 日" kanji="海" limit="60"></bushu-picker>
```

The element observes `lang`, `parts`, `kanji`, `limit`, `size`, `width`, `theme` and `label`. Set `options` for host data or callbacks. Removing a lookup attribute restores the corresponding host setting or default.
The methods are `toggle(part)`, `clear()` and `select(kanji)`. In `parts` and `toggle`, `阝` selects おおざと (as in 邦). For こざとへん (as in 阡), write `阡`. The `.picker` handle is available after `bushu-load`. See the [embed contract](../embeds.md) for option precedence, events and the iframe.
`@johnmorrisdotca/bushu/element/define` registers the default tag. Import `BushuPicker` or `definePicker` from `@johnmorrisdotca/bushu/element` for custom registration. The tag loads its own data when connected unless it has host radicals.
