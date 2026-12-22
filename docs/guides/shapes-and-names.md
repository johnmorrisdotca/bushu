---
title: Keep lookup keys and display shapes distinct
section: how-to
order: 3
description: Use native stand-in forms and school names without losing ambiguous radical identities.
---

## Draw the shape; retain its key

```ts
import { radicalForm } from "@johnmorrisdotca/bushu";
import { radicalName, radicalNameForShape, radicalNameEntry } from "@johnmorrisdotca/bushu/names";
console.log(radicalForm("汁"),radicalName("汁"),radicalNameForShape("氵"));
console.log(radicalNameEntry("邦")?.name,radicalNameEntry("阡")?.name);
```

RADKFILE uses stand-in keys such as 汁 for 氵. Display `radicalForm(key)` while keeping the key in your lookup state. Both 邦 and 阡 display 阝; they have different kanji memberships and different names. Key-based lookup preserves that distinction. Shape-name lookup deliberately chooses the first matching school name for an ambiguous shape.

The keys 母 and 毋 share the name なかれ and Kangxi number 80. The English gloss is “mother” for 母 and “not” for 毋. Each keeps its own lookup key.

## Handle unnamed components

The names table covers school radical names, not every component used by the search index. `radicalName` and `radicalNameEntry` return `null` when the table has no name. Show the native form or a neutral fallback rather than inventing a reading. Position and Kangxi number within a known entry may also be null.

## Every stand-in

RADKFILE predates Unicode having a character for every radical shape, so for a shape with no character of its own it writes a whole kanji that holds the shape, and
files the radical under the shape's strokes, not the stand-in's. Drawn as written, a picker puts a five-stroke kanji under three strokes and calls it "soup". So the key stays the key
(it is what the index speaks) and anything that **draws** a radical asks `radicalForm(key)` first. These are all 26, held by a test to the code:

| Key | Shape | School name |
| --- | --- | --- |
| `化` | 亻 | にんべん |
| `个` | 𠆢 | ひとやね |
| `并` | 丷 | はちがしら |
| `刈` | 刂 | りっとう |
| `ハ` | 八 | はち |
| `乞` | 𠂉 | (none) |
| `込` | 辶 | しんにょう |
| `汁` | 氵 | さんずい |
| `尚` | ⺌ | しょうかんむり |
| `犯` | 犭 | けものへん |
| `邦` | 阝 | おおざと |
| `阡` | 阝 | こざとへん |
| `忙` | 忄 | りっしんべん |
| `扎` | 扌 | てへん |
| `艾` | 艹 | くさかんむり |
| `ヨ` | 彐 | けいがしら |
| `礼` | 礻 | しめすへん |
| `老` | 耂 | おいかんむり |
| `杰` | 灬 | れっか |
| `初` | 衤 | ころもへん |
| `買` | 罒 | あみがしら |
| `疔` | 疒 | やまいだれ |
| `禹` | 禸 | じゅうのあし |
| `滴` | 啇 | (none) |
| `｜` | 丨 | たてぼう |
| `ノ` | 丿 | の |

(`滴` stands for 啇, the part of 敵, 適 and 摘. 邦 and 阡 are the same shape on the two sides of a character, and RADKFILE keeps two keys because the two kanji lists differ.)
EDRDG lists the same stand-ins, and the Unicode character it means by each (the CJK Radicals Supplement's ⺅ for 化), in `RADKFILE.unicode`. The shapes here are the CJK Unified Ideographs that look the same, which
nearly every font draws; a test holds the two lists to the same stand-ins.

The names are what a Japanese school calls a radical, and are neither a dictionary's English nor a course's mnemonics: 汁 (氵) is さんずい, 扎 (扌) is てへん, 艾 (艹) is くさかんむり.
`radicalName(key)` answers by RADKFILE key, `radicalNameForShape(shape)` by the character a reader sees, and `radicalNameEntry(key)` gives everything: the name, its romaji, an English meaning, where the shape sits and the
Kangxi radical it belongs to. Both 母 and 毋 use なかれ for Kangxi radical 80, with “mother” for 母 and “not” for 毋. 25 of the 253 have no entry in the names table (including 九, 井, 久 and 乞), and the name functions return `null` for those keys.

KRADFILE identifies the key 乞 as U+20089 (𠂉), a two-stroke component seen in 毎. The lookup keeps 乞 as the key, and `strokesOf("乞")` gives three for the whole kanji.
`withCorrectedStrokes` uses KANJIDIC2's six strokes for 舛. The correction is applied on reading, so the source data retains RADKFILE's count.
