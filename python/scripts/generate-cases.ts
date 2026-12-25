/**
 * Writes the cases the Python package must answer exactly as this TypeScript version does, into tests/cases/.
 * Each function with an input gets at least a thousand different ones, unusual ones among them. Run it from the
 * repository root: node python/scripts/generate-cases.ts
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { RADKFILE } from "../../src/data/radkfile.data.ts";
import * as forms from "../../src/forms.ts";
import * as names from "../../src/names.ts";
import * as radicals from "../../src/radicals.ts";
import * as strokes from "../../src/strokes.ts";
import { findRadicals, radicalTags, TAGS } from "../../src/tags.ts";
import type { Radical } from "../../src/types.ts";

const out = fileURLToPath(new URL("../tests/cases/", import.meta.url));
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

let state = 20260101;
function random(): number {
  state = (state + 0x6d2b79f5) >>> 0;
  let value = state;
  value = Math.imul(value ^ (value >>> 15), value | 1);
  value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
}
const int = (n: number) => Math.floor(random() * n);
const pick = <T>(list: readonly T[]): T => list[int(list.length)] as T;
const chance = (p: number) => random() < p;
const many = <T>(max: number, make: () => T, min = 0): T[] => Array.from({ length: min + int(max - min + 1) }, make);

const all = RADKFILE.radicals;
const KEYS = all.map((entry) => entry.radical);
const KANJI = [...new Set(all.flatMap((entry) => [...entry.kanji]))];
const ODD = [
  ..."氵忄扌艹辶阝刂亻灬礻衤罒犭⺌丿丨𠆢啇龠鬱亜あアaA1１ 　々〇㐂﨑𠮷",
  "\u{2000b}",
  "\u{1f600}",
  "\t",
  "\ufeff",
  "\u0085",
  "\u001c",
  "İ",
  "ſ",
  "ß",
];
const soup = (max: number) => many(max, () => pick(ODD)).join("");

/** Inputs until there are `count` different ones. */
function inputs(count: number, make: () => unknown[], first: unknown[][] = []): unknown[][] {
  const set = new Map(first.map((one) => [JSON.stringify(one), one]));
  for (let tries = 0; set.size < count; tries++) {
    if (tries > count * 200) throw new Error("too few different inputs");
    const one = make();
    set.set(JSON.stringify(one), one);
  }
  return [...set.values()];
}

function save(name: string, cases: unknown[][], run: (...args: never[]) => unknown): void {
  const lines = cases.map((args) => {
    const result = run(...(args as never[]));
    return JSON.stringify({
      a: args,
      r: result === undefined ? null : result instanceof Set ? [...result].sort() : result,
    });
  });
  writeFileSync(`${out}${name}.jsonl.gz`, gzipSync(`${lines.join("\n")}\n`));
  console.log(`${name}: ${lines.length} cases`);
}

/** A small index of made-up radicals, for the functions that take one. */
const little = (): Radical[] =>
  many(6, () => ({
    radical: chance(0.8) ? pick(KEYS) : pick(ODD),
    strokes: int(18),
    kanji: many(6, () => (chance(0.9) ? pick(KANJI.slice(0, 12)) : pick(ODD))).join(""),
  }));
const sometimes = () => (chance(0.12) ? little() : null);
const index = (given: Radical[] | null) => given ?? all;
const key = () => (chance(0.9) ? pick(KEYS) : pick(ODD));
/** Parts that often share kanji, taken from one kanji. */
function choice(given: Radical[] | null): string[] {
  if (given !== null) return many(3, () => (chance(0.85) && given.length ? pick(given).radical : key()));
  if (chance(0.3)) return many(4, key);
  const held = radicals.radicalsInKanji(all, pick(KANJI)).map((entry) => entry.radical);
  const chosen = many(4, () => pick(held), 1);
  if (chance(0.1)) chosen.push(key());
  return chosen;
}
const chosenCase = (): [string[], Radical[] | null] => {
  const given = sometimes();
  return [choice(given), given];
};

save("kanji_for_radicals", inputs(2500, chosenCase, [[[], null]]), (chosen: string[], given: Radical[] | null) =>
  radicals.kanjiForRadicals(index(given), chosen),
);
save("usable_radicals", inputs(1500, chosenCase, [[[], null]]), (chosen: string[], given: Radical[] | null) =>
  radicals.usableRadicals(index(given), chosen),
);
save("order_chosen", inputs(1200, chosenCase), (chosen: string[], given: Radical[] | null) =>
  radicals.orderChosen(index(given), chosen),
);
save(
  "radical_groups",
  inputs(1200, () => [little()], [[[]]]),
  radicals.radicalGroups,
);
save(
  "radicals_in_kanji",
  inputs(1500, () => {
    const given = chance(0.1) ? little() : null;
    return [chance(0.9) ? pick(KANJI) : soup(3), given];
  }),
  (kanji: string, given: Radical[] | null) => radicals.radicalsInKanji(index(given), kanji),
);
const listed = () => many(12, () => (chance(0.9) ? pick(KANJI) : pick(ODD)));
save(
  "sort_by_strokes",
  inputs(1200, () => [listed()], [[[]]]),
  strokes.sortByStrokes,
);
save(
  "fewest_strokes_first",
  inputs(1200, () => {
    const list = many(8, () => pick(KANJI.slice(0, 40)));
    return [list, Object.fromEntries(many(8, () => [pick(list.length ? list : ["一"]), int(20) - 2]))];
  }),
  (list: string[], counts: Record<string, number>) => radicals.fewestStrokesFirst(list, (one) => counts[one] ?? null),
);
save(
  "strokes_of",
  inputs(1500, () => [chance(0.9) ? pick(KANJI) : soup(2)], [[""], ["constructor"]]),
  strokes.strokesOf,
);

const shapes = [
  ...new Set([...KEYS, ...Object.values(forms.RADICAL_FORMS), ...ODD, "", "toString", "__proto__", "constructor"]),
];
const oneKey = () => [chance(0.6) ? pick(shapes) : chance(0.7) ? pick(KANJI) : soup(3)];
const keyCases = () =>
  inputs(
    1200,
    oneKey,
    shapes.map((one) => [one]),
  );
save("radical_form", keyCases(), forms.radicalForm);
save("is_radical_stand_in", keyCases(), forms.isRadicalStandIn);
save(
  "radical_strokes",
  inputs(1200, () => [oneKey()[0], int(20)], [["舛", 7]]),
  forms.radicalStrokes,
);
save(
  "with_corrected_strokes",
  inputs(1200, () => [[...little(), ...(chance(0.3) ? [{ radical: "舛", strokes: int(9), kanji: "舞" }] : [])]]),
  forms.withCorrectedStrokes,
);
save("radical_name", keyCases(), names.radicalName);
save("radical_name_entry", keyCases(), names.radicalNameEntry);
save("radical_name_for_shape", keyCases(), names.radicalNameForShape);
save("radical_tags", keyCases(), radicalTags);

const entries = KEYS.map(names.radicalNameEntry).filter((entry) => entry !== null);
const TERMS = [
  ...entries.flatMap((entry) => [
    entry.name,
    entry.name.slice(0, 2),
    entry.name.slice(0, 1),
    entry.romaji,
    entry.meaning,
    ...entry.meaning.split(/[^a-z]+/i),
  ]),
  ...TAGS.flatMap((tag) => [tag.id, tag.en, tag.ja, tag.reading, ...tag.search.en, ...tag.search.ja]),
  ...shapes,
  "a",
  "and",
  "of",
  "the",
  "to",
  "s",
  "in",
  "water and",
  "of the",
  "ｻﾝｽﾞｲ",
  "サンズイ",
  "Ｗａｔｅｒ",
  "  water  ",
  "water!!",
  "body-part",
  "body_part",
  "n/a",
  "?",
  "！",
];
const query = () => {
  const term = pick(TERMS);
  return pick([
    term,
    term,
    term,
    term.toUpperCase(),
    ` ${term}\u3000`,
    `${term} ${pick(TERMS)}`,
    `${term}${pick(ODD)}`,
    soup(6),
    term.slice(0, 1 + int(4)),
  ]).toWellFormed();
};
const tagIds = [...TAGS.map((tag) => tag.id), "nothing"];
const tagged = () => (chance(0.7) ? null : chance(0.6) ? pick(tagIds) : many(3, () => pick(tagIds)));
save(
  "find_radicals",
  inputs(4000, () => [query(), tagged()], [
    ["", null],
    ["", "water"],
    ["", []],
  ]),
  (text: string, tag: string | string[] | null) => findRadicals(text, tag === null ? {} : { tag: tag as never }),
);
