import type { Radical } from "./types.ts";

/**
 * WHAT A RADKFILE RADICAL LOOKS LIKE, AS OPPOSED TO WHAT IT IS KEYED BY.
 *
 * RADKFILE predates Unicode having a character for every radical shape, so for the shapes with no character of their own it
 * writes a whole kanji that contains the shape: 汁 for 氵, 扎 for 扌, 艾 for 艹, 込 for 辶. The stroke count beside each is the
 * radical's, not the stand-in's (汁 sits under three strokes because 氵 is three), and every kanji listed under it is a kanji
 * written with the shape, not with the stand-in. Drawn as written, a picker files a five-stroke kanji under three strokes
 * and names it "soup".
 *
 * So the key stays the key, since it is what the index and everything that looks a radical up speak, and anything that
 * DRAWS a radical asks `radicalForm` for its shape first. This table is the package's own. Each shape is the CJK
 * Unified Ideograph that is that shape, which nearly every font draws (EDRDG's own list of the same characters, in the
 * CJK Radicals Supplement and Kangxi blocks, is in `RADKFILE.unicode` from `@johnmorrisdotca/bushu/radkfile`, and a test
 * holds the two to the same set of keys).
 *
 * Both 邦 and 阡 come out as 阝, which is right: it is the same shape on the right of 部 and on the left of 陸, and RADKFILE
 * keeps two keys because the two kanji lists differ. The name tells them apart (おおざと and こざとへん).
 *
 * @example
 * ```ts
 * import { RADICAL_FORMS } from "@johnmorrisdotca/bushu";
 *
 * console.log(RADICAL_FORMS["汁"]);
 * ```
 */
export const RADICAL_FORMS: Readonly<Record<string, string>> = {
  // Two strokes.
  化: "亻",
  个: "𠆢",
  并: "丷",
  刈: "刂",
  ハ: "八",
  乞: "𠂉",
  // Three.
  込: "辶",
  汁: "氵",
  尚: "⺌",
  犯: "犭",
  邦: "阝",
  阡: "阝",
  忙: "忄",
  扎: "扌",
  艾: "艹",
  ヨ: "彐",
  // Four.
  礼: "礻",
  老: "耂",
  杰: "灬",
  // Five.
  初: "衤",
  買: "罒",
  疔: "疒",
  禹: "禸",
  // Eleven: the 啇 of 敵, 適 and 摘, keyed by 滴.
  滴: "啇",
  // One: a typographic bar and a katakana, standing for the strokes.
  "｜": "丨",
  ノ: "丿",
};

/** The shape to draw for a RADKFILE key: the stand-in's own shape (汁 gives 氵), or the key itself where it already is the shape.
 *
 * @param key - The RADKFILE radical key; use the key even when its displayed shape is a stand-in.
 * @returns The shape to draw for a RADKFILE key: the stand-in's own shape (汁 gives 氵), or the key itself where it already is the shape.
 * @example
 * ```ts
 * import { radicalForm } from "@johnmorrisdotca/bushu";
 *
 * console.log(radicalForm("汁"));
 * ```
 */
export function radicalForm(key: string): string {
  return isRadicalStandIn(key) ? RADICAL_FORMS[key]! : key;
}

/** True when the key is a stand-in, so that the form, not the key, is the thing to draw and to name.
 *
 * @param key - The RADKFILE radical key; use the key even when its displayed shape is a stand-in.
 * @returns True when the key is a stand-in, so that the form, not the key, is the thing to draw and to name.
 * @example
 * ```ts
 * import { isRadicalStandIn } from "@johnmorrisdotca/bushu";
 *
 * console.log(isRadicalStandIn("汁"));
 * ```
 */
export function isRadicalStandIn(key: string): boolean {
  return Object.hasOwn(RADICAL_FORMS, key);
}

/**
 * THE STROKE COUNT CORRECTION FOR 舛.
 *
 * KANJIDIC2 counts six strokes for 舛, which RADKFILE files under seven. KRADFILE identifies 乞 as the
 * key for 𠂉 (U+20089), the two-stroke component, so its RADKFILE count stands.
 *
 * Kept here and applied on reading (`radicalStrokes`, `withCorrectedStrokes`) so rebuilding RADKFILE preserves the correction.
 *
 * @example
 * ```ts
 * import { RADKFILE_STROKE_CORRECTIONS } from "@johnmorrisdotca/bushu";
 *
 * console.log(RADKFILE_STROKE_CORRECTIONS["舛"]);
 * ```
 */
export const RADKFILE_STROKE_CORRECTIONS: Readonly<Record<string, number>> = {
  舛: 6,
};

/** The stroke count to file a RADKFILE radical under, with the correction for 舛.
 *
 * @param key - The RADKFILE radical key; use the key even when its displayed shape is a stand-in.
 * @param radkfileStrokes - The original stroke count supplied by RADKFILE.
 * @returns The stroke count to file a RADKFILE radical under, with the correction for 舛.
 * @example
 * ```ts
 * import { radicalStrokes } from "@johnmorrisdotca/bushu";
 *
 * console.log(radicalStrokes("舛",7));
 * ```
 */
export function radicalStrokes(key: string, radkfileStrokes: number): number {
  return Object.hasOwn(RADKFILE_STROKE_CORRECTIONS, key) ? RADKFILE_STROKE_CORRECTIONS[key]! : radkfileStrokes;
}

/** The radicals with the stroke correction applied, as new entries in the same order.
 *
 * @param radicals - The native radical entries; these inputs are read without mutation.
 * @returns The radicals with the stroke correction applied, as new entries in the same order.
 * @example
 * ```ts
 * import { withCorrectedStrokes } from "@johnmorrisdotca/bushu";
 *
 * console.log(withCorrectedStrokes([{radical:"舛",strokes:7,kanji:"舛"}])[0].strokes);
 * ```
 */
export function withCorrectedStrokes(radicals: readonly Radical[]): Radical[] {
  return radicals.map((entry) => ({ ...entry, strokes: radicalStrokes(entry.radical, entry.strokes) }));
}
