import { RADICAL_NAMES } from "./data/names.data.ts";
import { RADICAL_TAG_ROWS } from "./data/radical-tags.data.ts";
import { radicalForm } from "./forms.ts";
import type { RadicalNameEntry } from "./names.ts";
import { type RadicalTag, type RadicalTagId, TAGS } from "./tag-vocabulary.ts";

export type { RadicalTag, RadicalTagId } from "./tag-vocabulary.ts";
export { TAGS } from "./tag-vocabulary.ts";

/**
 * Filters for `findRadicals`.
 *
 * @example
 * ```ts
 * import { findRadicals, type FindRadicalsOptions } from "@johnmorrisdotca/bushu/tags";
 *
 * const options: FindRadicalsOptions = { tag: ["water", "fire"] };
 * console.log(findRadicals("", options));
 * ```
 */
export type FindRadicalsOptions = {
  /** Keep the radicals of any of these kinds. An empty list leaves the filter open. */
  readonly tag?: RadicalTagId | readonly RadicalTagId[];
};

const NAMES: Readonly<Record<string, RadicalNameEntry>> = RADICAL_NAMES.names;
const PARENTS = new Map<string, string>(
  (TAGS as readonly RadicalTag[]).flatMap((tag) => (tag.parent === undefined ? [] : [[tag.id, tag.parent]])),
);

/** Every radical's tags, its broader kinds included, sorted and unique. */
const BY_KEY: ReadonlyMap<string, readonly RadicalTagId[]> = new Map(
  RADICAL_TAG_ROWS.map((row) => {
    const [key, ...ids] = row.split(" ") as [string, ...string[]];
    const all = new Set<string>();
    for (const id of ids)
      for (let one: string | undefined = id; one !== undefined; one = PARENTS.get(one)) all.add(one);
    return [key, Object.freeze([...all].sort() as RadicalTagId[])];
  }),
);

const fold = (text: string) =>
  text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .join(" ");

/** Words that are in many meanings and name nothing. */
const FILLER = new Set(["a", "and", "in", "of", "s", "the", "to"]);

const termsOf = (tag: RadicalTag) =>
  new Set([tag.id, tag.en, tag.ja, tag.reading, ...tag.search.en, ...tag.search.ja].map(fold));

/** The kinds of a radical.
 *
 * @param key - The RADKFILE radical key; use the key even when its displayed shape is a stand-in.
 * @returns Its tag IDs, broader kinds included, sorted; none for a key that is not a radical.
 * @example
 * ```ts
 * import { radicalTags } from "@johnmorrisdotca/bushu/tags";
 *
 * console.log(radicalTags("汁")); // ["water"]
 * ```
 */
export function radicalTags(key: string): readonly RadicalTagId[] {
  return BY_KEY.get(key) ?? [];
}

/** Radicals by shape, Japanese name, romaji, English meaning or kind. Give a result to `kanjiForRadicals` to see the kanji that hold it.
 *
 * A shape or key comes first, then a name or a meaning, then the radicals of a kind the whole text names. An English meaning
 * matches by whole words, so "ear" does not find "earth".
 *
 * @param text - What to look for, in English or Japanese. An empty text lists every radical that passes the filter.
 * @param options - Kinds to keep.
 * @returns RADKFILE keys, best first, in RADKFILE's order within a rank.
 * @example
 * ```ts
 * import { findRadicals } from "@johnmorrisdotca/bushu/tags";
 *
 * console.log(findRadicals("body parts").includes("手")); // true
 * console.log(findRadicals("さんずい")); // ["汁"]
 * ```
 */
export function findRadicals(text = "", options: FindRadicalsOptions = {}): string[] {
  const asked = typeof options.tag === "string" ? [options.tag] : (options.tag ?? []);
  const raw = text.trim();
  const query = fold(raw);
  const words = FILLER.has(query) ? "" : ` ${query} `;
  const named = new Set<string>(
    (TAGS as readonly RadicalTag[]).filter((tag) => termsOf(tag).has(query)).map((tag) => tag.id),
  );
  const rankOf = (key: string, tags: readonly RadicalTagId[]): number | undefined => {
    if (raw === "") return 0;
    if (key === raw || radicalForm(key) === raw) return 0;
    if (query === "") return undefined;
    const entry = NAMES[key];
    if (entry !== undefined) {
      const meaning = fold(entry.meaning);
      if (entry.name === query || entry.romaji === query || meaning === query) return 1;
      if (words !== "" && ` ${meaning} `.includes(words)) return 2;
      if (/^[ぁ-ゖー]{2,}$/.test(query) && entry.name.startsWith(query)) return 2;
    }
    return tags.some((id) => named.has(id)) ? 3 : undefined;
  };
  const found: { key: string; rank: number }[] = [];
  for (const [key, tags] of BY_KEY) {
    if (asked.length > 0 && !asked.some((id) => tags.includes(id))) continue;
    const rank = rankOf(key, tags);
    if (rank !== undefined) found.push({ key, rank });
  }
  return found.sort((a, b) => a.rank - b.rank).map(({ key }) => key);
}
