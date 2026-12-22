import { describe, expect, it } from "vitest";
import { RADICAL_TAG_ROWS } from "./data/radical-tags.data.ts";
import { RADKFILE } from "./data/radkfile.data.ts";
import { findRadicals, type RadicalTag, radicalTags, TAGS } from "./tags.ts";

const tags: readonly RadicalTag[] = TAGS;
const byId = new Map(tags.map((tag) => [tag.id, tag]));
const keys = RADKFILE.radicals.map((entry) => entry.radical);

describe("the radical kinds", () => {
  it("names every kind in English and Japanese, with a reading and search words", () => {
    expect(byId.size).toBe(tags.length);
    for (const tag of tags) {
      expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(tag.reading, tag.id).toMatch(/^[ぁ-ゖー]+$/);
      for (const words of [[tag.en], [tag.ja], tag.search.en, tag.search.ja]) {
        expect(words.length, tag.id).toBeGreaterThan(0);
        expect(words.every((word) => word.trim() !== "")).toBe(true);
      }
      if (tag.parent !== undefined) expect(byId.get(tag.parent)?.parent, tag.id).toBeUndefined();
    }
  });

  it("gives every radical at least one kind, parents included, and uses every kind", () => {
    expect(RADICAL_TAG_ROWS.map((row) => row.split(" ")[0])).toEqual(keys);
    const used = new Set<string>();
    for (const key of keys) {
      const held: readonly string[] = radicalTags(key);
      expect(held.length, key).toBeGreaterThan(0);
      for (const id of held) {
        expect(byId.has(id), `${key} ${id}`).toBe(true);
        const parent = byId.get(id)!.parent;
        if (parent !== undefined) expect(held).toContain(parent);
        used.add(id);
      }
    }
    expect(used.size).toBe(tags.length);
  });

  it("finds each kind by every name and search word it has", () => {
    for (const tag of tags) {
      const wanted = keys.filter((key) => (radicalTags(key) as readonly string[]).includes(tag.id));
      for (const word of [tag.id, tag.en, tag.ja, tag.reading, ...tag.search.en, ...tag.search.ja])
        expect(findRadicals(word), `${tag.id}: ${word}`).toEqual(expect.arrayContaining(wanted));
    }
  });

  it("finds body parts, weather and plants", () => {
    expect(findRadicals("body parts")).toEqual(expect.arrayContaining(["手", "足", "扎"]));
    expect(findRadicals("weather")).toContain("雨");
    expect(findRadicals("plants")).toEqual(expect.arrayContaining(["艾", "木"]));
    expect(findRadicals("ショクブツ")).toContain("木");
  });

  it("puts a shape, name or meaning before the rest of a kind", () => {
    expect(findRadicals("氵")).toEqual(["汁"]);
    expect(findRadicals("さんずい")).toEqual(["汁"]);
    expect(findRadicals("sanzui")).toEqual(["汁"]);
    expect(findRadicals("water").slice(0, 2)).toEqual(["汁", "水"]);
  });

  it("matches whole words of a meaning only, and nothing for a made-up or two-kind search", () => {
    expect(findRadicals("ear")).toEqual(["耳"]);
    expect(findRadicals("to")).toEqual([]);
    expect(findRadicals("zzzz")).toEqual([]);
    expect(findRadicals("body plants")).toEqual([]);
    expect(findRadicals("!?")).toEqual([]);
  });

  it("filters by any of the kinds asked, and lists everything for an empty search", () => {
    expect(findRadicals()).toEqual(keys);
    expect(findRadicals("", { tag: [] })).toEqual(keys);
    expect(findRadicals("", { tag: "fire" })).toEqual(["火", "杰"]);
    expect(findRadicals("water", { tag: "weather" })).toEqual(["冫", "雨"]);
  });
});
