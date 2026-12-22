/**
 * A kind of radical, with its English and Japanese names and the words a search accepts for it.
 *
 * @example
 * ```ts
 * import { TAGS, type RadicalTag } from "@johnmorrisdotca/bushu/tags";
 *
 * const water: RadicalTag | undefined = TAGS.find((tag) => tag.id === "water");
 * console.log(water?.ja); // 水
 * ```
 */
export type RadicalTag = {
  readonly id: string;
  readonly en: string;
  readonly ja: string;
  /** The Japanese name as it is read, in hiragana. */
  readonly reading: string;
  /** The broader kind this one belongs to. */
  readonly parent?: string;
  readonly search: {
    readonly en: readonly string[];
    readonly ja: readonly string[];
  };
};

/**
 * The kinds of radical, by what a radical means.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/bushu/tags";
 *
 * console.log(TAGS.map((tag) => tag.en));
 * ```
 */
export const TAGS = [
  { id: "people", en: "People", ja: "人", reading: "ひと", search: { en: ["person"], ja: ["人間", "にんげん"] } },
  {
    id: "body-part",
    en: "Body parts",
    ja: "体の部分",
    reading: "からだのぶぶん",
    search: { en: ["body part", "body"], ja: ["体", "からだ", "身体"] },
  },
  {
    id: "animal",
    en: "Animals",
    ja: "動物",
    reading: "どうぶつ",
    search: { en: ["animal", "creatures"], ja: ["生き物", "いきもの"] },
  },
  { id: "plant", en: "Plants", ja: "植物", reading: "しょくぶつ", search: { en: ["plant"], ja: ["草木", "くさき"] } },
  {
    id: "food",
    en: "Food and drink",
    ja: "食べ物",
    reading: "たべもの",
    search: { en: ["food", "foods"], ja: ["食品", "しょくひん"] },
  },
  { id: "water", en: "Water", ja: "水", reading: "みず", search: { en: ["water and ice"], ja: ["水と氷"] } },
  {
    id: "weather",
    en: "Weather",
    ja: "天気",
    reading: "てんき",
    search: { en: ["climate"], ja: ["気象", "きしょう"] },
  },
  {
    id: "landform",
    en: "Landforms",
    ja: "地形",
    reading: "ちけい",
    search: { en: ["landform", "terrain"], ja: ["土地", "とち"] },
  },
  { id: "fire", en: "Fire", ja: "火", reading: "ひ", search: { en: ["flame", "flames"], ja: ["炎", "ほのお"] } },
  {
    id: "material",
    en: "Materials",
    ja: "材料",
    reading: "ざいりょう",
    search: { en: ["material"], ja: ["素材", "そざい"] },
  },
  {
    id: "tool",
    en: "Tools",
    ja: "道具",
    reading: "どうぐ",
    search: { en: ["tool", "implements"], ja: ["器具", "きぐ"] },
  },
  {
    id: "weapon",
    en: "Weapons",
    ja: "武器",
    reading: "ぶき",
    parent: "tool",
    search: { en: ["weapon"], ja: ["武具", "ぶぐ"] },
  },
  {
    id: "container",
    en: "Containers",
    ja: "入れ物",
    reading: "いれもの",
    parent: "tool",
    search: { en: ["container", "vessels"], ja: ["容器", "器", "うつわ"] },
  },
  {
    id: "vehicle",
    en: "Vehicles",
    ja: "乗り物",
    reading: "のりもの",
    parent: "tool",
    search: { en: ["vehicle"], ja: ["車両", "しゃりょう"] },
  },
  {
    id: "dwelling",
    en: "Houses and buildings",
    ja: "家と建物",
    reading: "いえとたてもの",
    search: {
      en: ["dwelling", "dwellings", "house", "houses", "building", "buildings"],
      ja: ["住まい", "すまい", "建物", "たてもの"],
    },
  },
  {
    id: "garment",
    en: "Clothing and cloth",
    ja: "衣服と布",
    reading: "いふくとぬの",
    search: { en: ["clothing", "clothes", "cloth"], ja: ["衣類", "いるい", "服", "ふく", "布", "ぬの"] },
  },
  { id: "movement", en: "Movement", ja: "移動", reading: "いどう", search: { en: ["motion"], ja: ["動き", "うごき"] } },
  {
    id: "speech",
    en: "Words and sound",
    ja: "言葉と音",
    reading: "ことばとおと",
    search: { en: ["speech", "words", "sound"], ja: ["言葉", "ことば", "音", "おと"] },
  },
  {
    id: "sky",
    en: "Sky and time",
    ja: "空と時間",
    reading: "そらとじかん",
    search: { en: ["sky", "sun and moon"], ja: ["天体", "てんたい"] },
  },
  {
    id: "number",
    en: "Numbers",
    ja: "数",
    reading: "かず",
    search: { en: ["number", "numerals"], ja: ["数字", "すうじ"] },
  },
  {
    id: "quality",
    en: "Size and quality",
    ja: "大きさや様子",
    reading: "おおきさやようす",
    search: { en: ["qualities", "size"], ja: ["性質", "せいしつ"] },
  },
  {
    id: "colour",
    en: "Colours",
    ja: "色",
    reading: "いろ",
    parent: "quality",
    search: { en: ["colour", "color", "colors"], ja: ["色彩", "しきさい"] },
  },
  { id: "action", en: "Actions", ja: "動作", reading: "どうさ", search: { en: ["action"], ja: ["行動", "こうどう"] } },
  {
    id: "spirit",
    en: "Gods and ritual",
    ja: "神と祭り",
    reading: "かみとまつり",
    search: { en: ["god", "gods", "ritual", "religion"], ja: ["神", "信仰", "祭り", "まつり"] },
  },
  {
    id: "idea",
    en: "Ideas and society",
    ja: "考えや社会",
    reading: "かんがえやしゃかい",
    search: { en: ["ideas", "abstract"], ja: ["抽象"] },
  },
  {
    id: "stroke",
    en: "Strokes and shapes",
    ja: "線と形",
    reading: "せんとかたち",
    search: { en: ["strokes", "shapes"], ja: ["字の形", "じのかたち"] },
  },
] as const satisfies readonly RadicalTag[];

/** The ID of one of the kinds in `TAGS`.
 *
 * @example
 * ```ts
 * import type { RadicalTagId } from "@johnmorrisdotca/bushu/tags";
 *
 * const kind: RadicalTagId = "body-part";
 * console.log(kind);
 * ```
 */
export type RadicalTagId = (typeof TAGS)[number]["id"];
