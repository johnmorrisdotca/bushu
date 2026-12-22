---
title: The name, the roadmap and development
section: explanation
order: 16
description: Where the word comes from and what could come next.
---

## The name

*Bushu* (部首, 「ぶしゅ」) is Japanese for a radical, the part of a kanji that a dictionary files it under. It is written with 部, which
[Wiktionary](https://en.wiktionary.org/wiki/%E9%83%A8) glosses as a section, a part, and 首, which it glosses as a neck, a head or a chief: the head part of a character.
Wiktionary's entry for [部首](https://en.wiktionary.org/wiki/%E9%83%A8%E9%A6%96) gives "radical (of a Chinese character)". (The sources were read on 2026-10-01.) The lookup it names, by several parts at once, is the multi-radical lookup of the dictionary sites.

## Roadmap

1.0.0 is complete as far as it goes. What is **done**: the lookup, the data and the names, the shapes, the strokes, the picker and the tag, English and Japanese, and a monthly refresh. What is **not**, and could come next:

- Kanji beyond JIS X 0208. The [EDRDG archive](https://www.edrdg.org/pub/Nihongo/) lists Jim Rose's extended decomposition files separately. Broader coverage needs verified redistribution terms and a compatible index.
- A search box beside the grid that finds a radical by its name, in kana, romaji or English, as the dictionary sites have.
- A stroke-count filter on the matches, and a filter on the grid's own stroke counts.
- A font for the handful of shapes (𠆢, ⺌) that some systems lack.
- The Japanese in the picker is written by the author of the package and has not been read by a native reader: corrections are welcome (the issue template says how).

## Development

The commands are in the [README](../../README.md#development--開発).
