---
title: The data, limits and theming
section: explanation
order: 13
description: What each entry holds, the first calls, the colours and the limits.
---

## The data

| Entry point | What it holds | Made from |
| --- | --- | --- |
| `@johnmorrisdotca/bushu/radkfile` | `RADKFILE.radicals` has all 253 radicals with their strokes and member kanji. `RADKFILE.unicode` maps stand-ins to Unicode forms. `RADKFILE.sources` records the provenance. | RADKFILE and KRADFILE |
| `@johnmorrisdotca/bushu/names` | `radicalName`, `radicalNameEntry`, `radicalNameForShape`, `radicalNameCount` and `RADICAL_NAMES` | Kanji alive |
| `@johnmorrisdotca/bushu/tags` | Radicals by kind of meaning: `TAGS`, `radicalTags`, `findRadicals`. | This package, by hand |
| `@johnmorrisdotca/bushu/strokes` | `strokesOf`, `sortByStrokes` and `KANJI_STROKES`, grouped by count | KANJIDIC2 |

Each is its own entry point, so a page loads only what it uses. Every file of data says what it was made from, at what address, with what SHA-256, and what date the file gave itself, and a test holds
[NOTICE.md](../../NOTICE.md) to the same figures. `pnpm data:radkfile` makes the radicals and strokes again from EDRDG's files and `pnpm data:names` the names; both are deterministic.

## The calls to learn first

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
