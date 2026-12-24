/**
 * THE WORDS BUSHU SAYS, in English, Japanese and French: what the picker's buttons and lines of words say, and what a screen reader hears.
 * A page can read or override the strings for any supported language.
 *
 * `{name}` in a line is a value filled in; a line `foo` that has a `fooOne` beside it is said as `fooOne` when its `{n}` is 1.
 *
 * @example
 * ```ts
 * import type { BushuLanguage } from "@johnmorrisdotca/bushu/picker";
 *
 * const value: BushuLanguage = "ja";
 * console.log(value);
 * ```
 */
export type BushuLanguage = "en" | "ja" | "fr";

/**
 * Native English, Japanese and French radical-picker controls, results and accessible announcements.
 *
 * @example
 * ```ts
 * import { BUSHU_STRINGS } from "@johnmorrisdotca/bushu/picker";
 *
 * console.log(BUSHU_STRINGS.ja.pickerLabel);
 * ```
 */
export const BUSHU_STRINGS: Record<BushuLanguage, Record<string, string>> = {
  en: {
    pickerLabel: "Find a kanji by its parts",
    chosenLabel: "Parts you have chosen",
    chosenNone: "No parts chosen yet.",
    clear: "Clear",
    removePart: "Take away {part}",
    resultsLabel: "Kanji that hold every chosen part",
    gridLabel: "Parts, by stroke count",
    groupLabel: "{n} strokes",
    groupLabelOne: "1 stroke",
    chooseSome: "Choose the parts you can see in the kanji.",
    found: "{n} kanji hold all of these parts.",
    foundOne: "1 kanji holds all of these parts.",
    foundNone: "No kanji holds all of these parts. Take one away.",
    foundMore: "{n} kanji hold all of these parts. Showing the first {shown}: choose another part to narrow them.",
    tileLabel: "{part}, {name}, {n} strokes",
    tileLabelOne: "{part}, {name}, 1 stroke",
    tileLabelBare: "{part}, {n} strokes",
    tileLabelBareOne: "{part}, 1 stroke",
    detailEmpty: "Tap a kanji to see what it is made of.",
    detailTitle: "Parts of {kanji}",
    detailStrokes: "{n} strokes",
    detailStrokesOne: "1 stroke",
    detailUnknown: "{kanji} is not in the index.",
    copy: "Copy",
    copied: "Copied",
    pick: "Show the parts of {kanji}",
    loadError: "The radical picker could not load.",
  },
  ja: {
    pickerLabel: "部品から漢字を探す",
    chosenLabel: "選んだ部品",
    chosenNone: "まだ部品を選んでいません。",
    clear: "クリア",
    removePart: "{part}をはずす",
    resultsLabel: "選んだ部品をすべて含む漢字",
    gridLabel: "部品（画数順）",
    groupLabel: "{n}画",
    groupLabelOne: "1画",
    tileLabel: "{part}、{name}、{n}画",
    tileLabelOne: "{part}、{name}、1画",
    tileLabelBare: "{part}、{n}画",
    tileLabelBareOne: "{part}、1画",
    chooseSome: "漢字の中に見える部品を選んでください。",
    found: "この部品をすべて含む漢字は{n}字です。",
    foundOne: "この部品をすべて含む漢字は1字です。",
    foundNone: "この部品をすべて含む漢字はありません。ひとつはずしてください。",
    foundMore: "この部品をすべて含む漢字は{n}字です。最初の{shown}字を表示しています。部品を足すと絞れます。",
    detailEmpty: "漢字をタップすると、その部品が見られます。",
    detailTitle: "{kanji}の部品",
    detailStrokes: "{n}画",
    detailStrokesOne: "1画",
    detailUnknown: "{kanji}は索引にありません。",
    copy: "コピー",
    copied: "コピーしました",
    pick: "{kanji}の部品を見る",
    loadError: "部首選択画面を読み込めませんでした。",
  },
  fr: {
    pickerLabel: "Trouver un kanji par ses éléments",
    chosenLabel: "Éléments choisis",
    chosenNone: "Aucun élément choisi pour l'instant.",
    clear: "Effacer",
    removePart: "Retirer {part}",
    resultsLabel: "Kanji qui contiennent tous les éléments choisis",
    gridLabel: "Éléments, par nombre de traits",
    groupLabel: "{n} traits",
    groupLabelOne: "1 trait",
    tileLabel: "{part}, {name}, {n} traits",
    tileLabelOne: "{part}, {name}, 1 trait",
    tileLabelBare: "{part}, {n} traits",
    tileLabelBareOne: "{part}, 1 trait",
    chooseSome: "Choisissez les éléments que vous voyez dans le kanji.",
    found: "{n} kanji contiennent tous ces éléments.",
    foundOne: "1 kanji contient tous ces éléments.",
    foundNone: "Aucun kanji ne contient tous ces éléments. Retirez-en un.",
    foundMore:
      "{n} kanji contiennent tous ces éléments. Les {shown} premiers sont affichés\u00a0: choisissez un autre élément pour affiner la recherche.",
    detailEmpty: "Touchez un kanji pour voir de quoi il est composé.",
    detailTitle: "Éléments de {kanji}",
    detailStrokes: "{n} traits",
    detailStrokesOne: "1 trait",
    detailUnknown: "{kanji} n'est pas dans l'index.",
    copy: "Copier",
    copied: "Copié",
    pick: "Afficher les éléments de {kanji}",
    loadError: "Le sélecteur de radicaux n'a pas pu être chargé.",
  },
};

/** The language a `lang` attribute asks for: Japanese for any `ja`, French for any `fr`, English for everything else.
 *
 * @param tag - A language tag; Japanese tags select ja, French tags select fr and all other tags select en.
 * @returns The language a `lang` attribute asks for: Japanese for any `ja`, French for any `fr`, English for everything else.
 * @example
 * ```ts
 * import { bushuLanguageOf } from "@johnmorrisdotca/bushu/picker";
 *
 * console.log(bushuLanguageOf("ja-JP"));
 * ```
 */
export function bushuLanguageOf(tag: string | null | undefined): BushuLanguage {
  const language = /^(ja|fr)(?:-|$)/i.exec(tag ?? "")?.[1]?.toLowerCase();
  return language === "ja" || language === "fr" ? language : "en";
}

/** A line in a language, with its `{name}` values filled in, and its `One` form when `n` is 1.
 *
 * @param language - The native English, Japanese or French picker language.
 * @param key - The native localized-message key, such as found.
 * @param values - Replacement values for brace-delimited native message placeholders.
 * @returns A line in a language, with its `{name}` values filled in, and its `One` form when `n` is 1.
 * @example
 * ```ts
 * import { bushuSay } from "@johnmorrisdotca/bushu/picker";
 *
 * console.log(bushuSay("en","found",{n:2}));
 * ```
 */
export function bushuSay(language: BushuLanguage, key: string, values: Record<string, string | number> = {}): string {
  const table = BUSHU_STRINGS[Object.hasOwn(BUSHU_STRINGS, language) ? language : "en"];
  const one = values.n === 1 && Object.hasOwn(table, `${key}One`) ? `${key}One` : key;
  const english = BUSHU_STRINGS.en;
  const line = Object.hasOwn(table, one) ? table[one]! : Object.hasOwn(english, one) ? english[one]! : key;
  return line.replace(/\{(\w+)\}/g, (whole, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : whole,
  );
}
