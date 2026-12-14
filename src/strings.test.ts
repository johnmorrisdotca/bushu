import { describe, expect, it } from "vitest";

import { BUSHU_STRINGS, bushuLanguageOf, bushuSay } from "./strings.ts";

describe("the words", () => {
  it("have every line in every language, with the same values to fill in", () => {
    const en = Object.keys(BUSHU_STRINGS.en).sort();
    for (const language of ["ja", "fr"] as const) {
      expect(Object.keys(BUSHU_STRINGS[language]).sort(), language).toEqual(en);
      for (const key of en) {
        const values = (line: string): string[] => [...line.matchAll(/\{(\w+)\}/g)].map((m) => m[1]!).sort();
        expect(values(BUSHU_STRINGS[language][key]!), `${language} ${key}`).toEqual(values(BUSHU_STRINGS.en[key]!));
        expect(BUSHU_STRINGS[language][key]!.trim(), `${language} ${key}`).not.toBe("");
      }
    }
  });

  it("fill values in, and say the one form when the number is one", () => {
    expect(bushuSay("en", "found", { n: 36 })).toBe("36 kanji hold all of these parts.");
    expect(bushuSay("en", "found", { n: 1 })).toBe("1 kanji holds all of these parts.");
    expect(bushuSay("en", "groupLabel", { n: 3 })).toBe("3 strokes");
    expect(bushuSay("en", "groupLabel", { n: 1 })).toBe("1 stroke");
    expect(bushuSay("ja", "groupLabel", { n: 1 })).toBe("1画");
    expect(bushuSay("ja", "found", { n: 36 })).toBe("この部品をすべて含む漢字は36字です。");
    expect(bushuSay("fr", "groupLabel", { n: 1 })).toBe("1 trait");
    expect(bushuSay("fr", "groupLabel", { n: 3 })).toBe("3 traits");
    expect(bushuSay("fr", "found", { n: 36 })).toBe("36 kanji contiennent tous ces éléments.");
    expect(bushuSay("fr", "found", { n: 1 })).toBe("1 kanji contient tous ces éléments.");
    expect(bushuSay("en", "nothing there")).toBe("nothing there");
    expect(bushuSay("en", "toString")).toBe("toString");
  });

  it("read a language from a lang attribute", () => {
    expect(bushuLanguageOf("ja")).toBe("ja");
    expect(bushuLanguageOf("ja-JP")).toBe("ja");
    expect(bushuLanguageOf("fr")).toBe("fr");
    expect(bushuLanguageOf("fr-CA")).toBe("fr");
    expect(bushuLanguageOf("FR-ca")).toBe("fr");
    expect(bushuLanguageOf("frm")).toBe("en");
    expect(bushuLanguageOf("jv")).toBe("en");
    expect(bushuLanguageOf("jam")).toBe("en");
    expect(bushuLanguageOf("en-GB")).toBe("en");
    expect(bushuLanguageOf("")).toBe("en");
    expect(bushuLanguageOf(null)).toBe("en");
  });
});
