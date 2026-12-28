<p align="center"><a href="https://johnmorrisdotca.github.io/bushu/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/thumbnail.png" alt="Bushu: the picker's radical tiles with 日 and 月 chosen, and 明 with the other kanji that hold both parts." width="1200"></picture></a></p>

<h1 align="center">Bushu <sub>部首</sub> — Find kanji by their radicals</h1>

<p align="center">部首から漢字を探す</p>

<p align="center"><strong>Find a kanji by the parts it is made of, for JavaScript and TypeScript.</strong><br>
Choose the parts you can see, and get every kanji that holds all of them, with the parts that could still narrow the search kept lit and the rest dimmed: the multi-radical lookup that dictionary sites have, as a small package. The 253 radicals and their 6,355 kanji from RADKFILE, the shapes people see (氵 for the 汁 the file keys it by), the names a Japanese school teaches (さんずい, にんべん), the strokes of every kanji, and a radical picker for any page, as a function call or a tag, in English and Japanese. No dependencies.</p>

<p align="center"><strong>漢字を作る部品から漢字を探す、JavaScript と TypeScript 向けのパッケージです。</strong><br>
見えている部品を選ぶと、そのすべてを含む漢字が出ます。さらに絞り込める部品は明るいまま、ほかは薄くなります。辞書サイトにある複数部首検索を、小さなパッケージにしました。RADKFILE の 253 の部首と 6,355 の漢字、人が目にする形（ファイルでは 汁 をキーにしている 氵 など）、日本の学校で習う名前（さんずい、にんべん）、すべての漢字の画数、どのページにも置ける部首の選択画面（関数でもタグでも使えます。英語と日本語に対応）が入っています。依存パッケージはありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/bushu/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/bushu/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/bushu"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/bushu?color=2f5d4a"></a>
  <a href="./NOTICE.md"><img alt="Code MIT; data CC BY-SA 4.0 and CC BY 4.0" src="https://img.shields.io/badge/licence-MIT%20code%2C%20CC%20BY--SA%20data-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/bushu/docs/api/main/index.html"><img alt="0.9 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-0.9%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/bushu#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/bushu/"><strong>Find a kanji →</strong></a> · <a href="https://johnmorrisdotca.github.io/bushu/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/bushu/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/bushu/api.html">API reference</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English: the page header with the language chooser, five cloth patches and the Help switch, the grid of 253 radicals by stroke count on the left with the parts that cannot narrow the search dimmed, and on the right the chosen parts 日 sun and 月 moon, the line &quot;31 kanji hold all of these parts&quot;, the list of those kanji with 明 selected, and the card of 明 with its eight strokes and its two parts" width="600">
</picture>
<br><em>The demo on a desk: 日 and 月 chosen, 31 kanji hold both, 明 opened.</em><br><em>机の上のデモ。日 と 月 を選び、両方を含む 31 の漢字から 明 を開いたところです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: the part 氵 chosen with its school name さんずい, the line saying how many kanji hold it, the list of kanji, the card of 海 with its strokes and parts, and the start of the grid of parts under its stroke headings" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em><br><em>日本語表示のスマートフォン。端末の明るい表示と暗い表示に合わせます。</em>
</td>
</tr>
</table>

You cannot type a kanji you cannot read, and you cannot look it up by a reading you do not know. But you can see that it has 氵 on the left and 毎 on the right.
Bushu is that lookup: choose the parts, and the kanji that hold all of them are listed, simplest first. It is a package for finding kanji by their parts, and
a picker built from it, which is in [the demo](https://johnmorrisdotca.github.io/bushu/) with nothing to install.

読めない漢字は入力できず、知らない読みでは引けません。それでも、左に 氵、右に 毎 があることは見えます。Bushu はその引き方です。部品を選ぶと、すべてを含む漢字が、画数の少ない順に並びます。部品から漢字を探すパッケージと、それで作った選択画面があります。選択画面は[デモ](https://johnmorrisdotca.github.io/bushu/)で、何もインストールせずに試せます。

## In 30 seconds / 30秒で始める

```sh
npm install @johnmorrisdotca/bushu
```

```ts
import { kanjiForRadicals, radicalForm, usableRadicals } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";
import { radicalName } from "@johnmorrisdotca/bushu/names";

const radicals = RADKFILE.radicals;                  // 253 parts, each with every kanji that holds it
kanjiForRadicals(radicals, ["日", "月"]);            // ["厭", "臆", …, "明", …]: the kanji with both parts
usableRadicals(radicals, ["日", "月"]);              // the parts that can still narrow them: dim the others
radicalForm("汁");                                   // "氵": RADKFILE keys a shape by a kanji that holds it
radicalName("汁");                                   // "さんずい": what a school calls it
```

And in a page, the whole picker, with nothing else to set up:

ページには、ほかに何も設定せず、選択画面をそのまま置けます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/bushu@1/dist/element-define.js"></script>
<bushu-picker lang="ja" parts="氵 日"></bushu-picker>
```

## Who it is for / こんな方に

- **Kanji dictionaries and study apps** that want a lookup by parts for a reader who cannot type the character, as Jisho and WWWJDIC have, without a server: the data is a plain import and the search is a set intersection.
  **漢字の辞書や学習アプリ。** 字を入力できない人のために、Jisho や WWWJDIC のような部品検索を、サーバーなしで用意できます。データはそのまま読み込め、検索は集合の共通部分を取るだけです。
- **Anyone who needs the decomposition**: which parts is this kanji made of, and which kanji hold this part, in the 6,355 kanji of JIS X 0208, with the shapes and the names of the parts as people see and say them.
  **漢字の分解が必要な人。** JIS X 0208 の 6,355 の漢字について、どの部品でできているか、ある部品を含む漢字はどれかを、人が見て呼ぶ形と名前でわかります。
- **Pages that want the picker**: the grid by stroke count, the narrowing, the card of a kanji, in English, Japanese and French, as one call or one tag.
  **選択画面がほしいページ。** 画数順の一覧、絞り込み、漢字のカードを、英語・日本語・フランス語で、関数1つかタグ1つで置けます。

## Features / 特長

- **Every part narrows.** The matches are the kanji that hold all of the chosen parts, and `usableRadicals` says which other parts still lead anywhere, so a picker can dim the dead ends instead of letting a reader click their way to an empty list.
  **部品を選ぶほど絞れます。** 結果は、選んだ部品をすべて含む漢字です。`usableRadicals` はまだ先がある部品を返すので、行き止まりを薄くでき、空の一覧にたどり着かせません。
- **The data is EDRDG's own**: RADKFILE's 253 radicals with their 6,355 kanji, checked against KRADFILE, which lists the same thing from the other side, and rebuilt from the Group's files by a script that records each file's address, date and SHA-256.
  **データは EDRDG のものです。** RADKFILE の 253 の部首と 6,355 の漢字です。同じ内容を逆向きに並べた KRADFILE と照合し、各ファイルの取得元、日付、SHA-256 を記録するスクリプトで作り直しています。
- **The shapes people see.** RADKFILE uses JIS X 0208 keys for shapes such as 氵, 扌 and 艹 (汁, 扎 and 艾), with the radical's stroke count beside each key. `radicalForm` gives the shape, and `withCorrectedStrokes` files 舛 under six strokes.
  **人が目にする形。** RADKFILE は 氵、扌、艹 などの形に JIS X 0208 のキー（汁、扎、艾）を使い、キーの横に部首の画数を記します。`radicalForm` は形を返し、`withCorrectedStrokes` は 舛 を6画に入れます。
- **The names a school teaches**: さんずい, にんべん, くさかんむり, 228 of the 253, in hiragana, with romaji, an English meaning, the Kangxi number and the position (へん, つくり, かんむり) where Kanji alive supplies it.
  **学校で習う名前。** さんずい、にんべん、くさかんむりなど、253 のうち 228 に、ひらがな、ローマ字、英語の意味、康熙部首の番号、Kanji alive にある場合は位置（へん、つくり、かんむり）があります。
- **Radicals by kind**: all 253 are tagged in 26 kinds, such as body parts, water or plants, searchable in English and Japanese.
  **種類で探せます。** 253 のすべてに、体の部分、水、植物など 26 種類のタグがあり、英語と日本語で検索できます。
- **Strokes** for every one of the 6,355 kanji, from KANJIDIC2, to put the matches simplest first.
  **画数。** 6,355 の漢字すべての画数を KANJIDIC2 から持ち、結果を画数の少ない順に並べます。
- **A picker for any page**: `mountBushu` or `<bushu-picker>`. The grid by stroke count, the chosen parts as chips, the matches, and a card for the kanji tapped, with its parts and a Copy button. Parts that cannot narrow are dimmed and cannot be pressed.
  **どのページにも置ける選択画面。** `mountBushu` か `<bushu-picker>` を使います。画数順の一覧、選んだ部品、結果、押した漢字のカード（部品とコピーボタン付き）があります。絞り込めない部品は薄くなり、押せません。
- **English, Japanese and French** in the picker's words, and in the radicals' names in English and Japanese, followed from the page's `lang`.
  **英語、日本語、フランス語。** 選択画面の言葉は3つの言語、部首の名前は英語と日本語で、ページの `lang` に合わせます。
- **Light and dark**, custom properties to set, 44-pixel touch targets, nothing moving when something is chosen, and a layout that fits a phone at 390 pixels.
  **明るい表示と暗い表示。** 設定できるカスタムプロパティ、44ピクセルのタッチ領域があり、何かを選んでも画面は動かず、390ピクセル幅のスマートフォンに収まります。
- **No dependencies**, no network requests (the data is imported, not fetched), and nothing stored outside the page it is in.
  **依存パッケージはありません。** 通信もしません（データは取得せず読み込みます）。置いたページの外には何も保存しません。

### What's in it / 画面の中身

Each picture is the real picker, drawn by the package and taken from [the demo](https://johnmorrisdotca.github.io/bushu/) with `pnpm screenshots:readme`, in light and dark.

どの画像も実際の選択画面です。パッケージが描いたものを、`pnpm screenshots:readme` で[デモ](https://johnmorrisdotca.github.io/bushu/)から明るい表示と暗い表示で撮っています。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/narrowing-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/narrowing-desk-light.webp" alt="The picker with the parts 日 and 月 chosen: the grid of radicals by stroke count, with the parts no remaining kanji holds dimmed and the parts that can still narrow the search in full strength, beside the two chosen parts, the line &quot;31 kanji hold all of these parts&quot; and the list of those kanji" width="400">
</picture>
<br><em><strong>Narrowing.</strong> Every kanji that holds all the chosen parts is listed, and the parts that could not narrow it further are dimmed.</em><br><em><strong>絞り込み。</strong> 選んだ部品をすべて含む漢字が並び、それ以上絞れない部品は薄くなります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/japanese-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/japanese-desk-light.webp" alt="The picker in Japanese with the part 氵 chosen: the stroke headings in Japanese, the chosen part with its school name さんずい, the line saying how many kanji hold it and that the first 120 are shown, and the list of kanji" width="400">
</picture>
<br><em><strong>In Japanese.</strong> The picker's words and the radicals' names follow the page's <code>lang</code>.</em><br><em><strong>日本語表示。</strong> 選択画面の言葉と部首の名前は、ページの <code>lang</code> に合わせます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/grid-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/grid-phone-light.webp" alt="The top of the radical grid on a phone with 日 and 月 chosen: the headings 1 stroke, 2 strokes and 3 strokes, each over rows of 44-pixel tiles, the chosen parts filled in and the parts no kanji could join to them dimmed" width="220">
</picture>
<br><em><strong>The grid.</strong> Parts sit under their stroke counts, on tiles a finger can press, and the ones that lead nowhere are dimmed.</em><br><em><strong>部品の一覧。</strong> 部品は画数ごとに、指で押せる大きさで並びます。先がない部品は薄くなります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/kanji-card-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/kanji-card-phone-light.webp" alt="The card of the kanji 明 on a phone: the kanji in large type, the words Parts of 明 and 8 strokes, a Copy button, and its two parts 日 sun and 月 moon as pressed buttons" width="300">
</picture>
<br><em><strong>A kanji's card.</strong> Its strokes, a Copy button, and the parts it is made of, each of which can be chosen from there.</em><br><em><strong>漢字のカード。</strong> 画数、コピーボタン、含まれる部品があり、部品はここからも選べます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/matches-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/matches-desk-light.webp" alt="The list of matches for the part 扌 on a desk: a box of kanji, each on its own 44-pixel tile, simplest first, in a list that scrolls" width="300">
</picture>
<br><em><strong>The matches.</strong> Simplest first, in a box that scrolls and stops at 120 unless <code>limit</code> says.</em><br><em><strong>結果。</strong> 画数の少ない順で、スクロールする枠に表示します。<code>limit</code> で指定しなければ 120 件までです。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/school-names-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/bushu/main/docs/images/school-names-desk-light.webp" alt="Three chosen parts drawn as chips: 氵 with its school name さんずい, 扌 with てへん and 日 with ひ, and a Clear button after them" width="400">
</picture>
<br><em><strong>The names a school teaches.</strong> Beside each chosen part, in Japanese; in English, its meaning.</em><br><em><strong>学校で習う名前。</strong> 日本語では選んだ部品の横に名前、英語では意味が出ます。</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

### Install under another name / 別の名前でインストールする

```sh
npm install kanji@npm:@johnmorrisdotca/bushu
```

```ts no-check
import { radicalForm } from "kanji";
console.log(radicalForm("汁"));
```

### Install / インストール

```sh
npm install @johnmorrisdotca/bushu
# or: pnpm add @johnmorrisdotca/bushu
# or: yarn add @johnmorrisdotca/bushu
```

A page with no bundler loads the tag from a CDN (`@1` is the major version):

バンドラーを使わないページでは、CDN からタグを読み込みます（`@1` はメジャーバージョンです）。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/bushu@1/dist/element-define.js"></script>
```

The lookup alone, a picker mounted by a call, the `<bushu-picker>` tag and Angular are in [Using Bushu in a project](docs/guides/in-a-project.md).

検索だけを使う方法、関数で置く選択画面、`<bushu-picker>` タグ、Angular の例は[プロジェクトで Bushu を使う](docs/guides/ja/in-a-project.md)にあります。

### React

```jsx
import { useEffect, useRef } from "react";
import "@johnmorrisdotca/bushu/element/define";

export function KanjiFinder({ onPick }) {
  const tag = useRef(null);
  useEffect(() => {
    const listen = (event) => onPick(event.detail.kanji);
    tag.current.addEventListener("bushu-pick", listen);
    return () => tag.current?.removeEventListener("bushu-pick", listen);
  }, [onPick]);
  return <bushu-picker ref={tag} lang="en" limit="60" />;
}
```

### Vue

```vue
<script setup>
import "@johnmorrisdotca/bushu/element/define";
// vite.config.js: vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "bushu-picker" } } })
const picked = (event) => console.log(event.detail.kanji, event.detail.parts);
</script>

<template>
  <bushu-picker lang="ja" parts="氵" @bushu-pick="picked" />
</template>
```

### Svelte

```svelte
<script>
  import "@johnmorrisdotca/bushu/element/define";
  let kanji = "";
</script>

<bushu-picker lang="en" on:bushu-pick={(event) => (kanji = event.detail.kanji)}></bushu-picker>
<p>{kanji}</p>
```

### What a page that shows this data says / このデータを表示するページに書くこと

EDRDG's licence asks that a page showing its data acknowledges the source, and [NOTICE.md](./NOTICE.md) has a line for it. The demo's footer is an example.

EDRDG のライセンスでは、データを表示するページに出典を示す必要があります。[NOTICE.md](./NOTICE.md) にそのための一文があります。デモのフッターが例です。

### Embed builder / 埋め込みビルダー

[Build a radical picker](https://johnmorrisdotca.github.io/bushu/builder.html), preview it and copy element, iframe, module, React 19, Vue, Svelte, Angular, HTML or URL code. Choices stay in the URL; the embed reads no storage. `size` selects small (320px), medium (480px) or large (640px), with optional pixel `width`, auto/light/dark `theme` and a spoken `label`. See [the embed guide](docs/embeds.md).

[部首の選択画面を作る](https://johnmorrisdotca.github.io/bushu/builder.html)ページで、プレビューして、要素、iframe、モジュール、React 19、Vue、Svelte、Angular、HTML、URL のコードをコピーできます。選んだ内容は URL に残り、埋め込みはブラウザーの保存領域を読みません。`size` は小（320px）、中（480px）、大（640px）を選び、ピクセル指定の `width`、自動・明・暗の `theme`、読み上げ用の `label` も使えます。[埋め込みの説明](docs/embeds.md)をご覧ください。

## Examples / 使用例

`pnpm test:readme` runs the TypeScript and JavaScript examples against the built package and checks lines marked `// =>` against their printed output. Browser-only TypeScript examples are type-checked.

`pnpm test:readme` は TypeScript と JavaScript の例を、ビルドしたパッケージで実行し、`// =>` の行を出力と照らし合わせます。ブラウザー専用の TypeScript の例は型だけを確認します。

More examples are in [More examples](docs/guides/more-examples.md): choosing by the shape a reader sees, a search route, listening to a picker, loading the data late and a look of your own.

ほかの例は[その他の使用例](docs/guides/ja/more-examples.md)にあります。目に見える形で選ぶ、検索用の URL、選択画面のイベントを受け取る、データをあとで読み込む、見た目を変える、の例です。

### A page with nothing else / これだけのページ

Save this as `kanji.html` and open it. The tag loads its own data and draws the whole picker:

これを `kanji.html` として保存して開きます。タグが自分のデータを読み込み、選択画面全体を描きます。

```html
<!doctype html>
<meta charset="utf-8">
<title>Find a kanji</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/bushu@1/dist/element-define.js"></script>
<bushu-picker lang="en" parts="日 月"></bushu-picker>
```

### The kanji that hold every chosen part / 選んだ部品をすべて含む漢字

```ts
import { kanjiForRadicals, withCorrectedStrokes } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";
import { sortByStrokes } from "@johnmorrisdotca/bushu/strokes";

const radicals = withCorrectedStrokes(RADKFILE.radicals);
const found = kanjiForRadicals(radicals, ["日", "月"]);
console.log(found.length);                       // => 31
console.log(JSON.stringify(sortByStrokes(found).slice(0, 6))); // => ["明","胆","胛","胄","脂","萌"]
```

### Which parts can still help / まだ使える部品

`usableRadicals` is what dims the grid: the parts that appear in at least one of the kanji left.

一覧の部品を薄くするのは `usableRadicals` です。残った漢字のどれかに含まれる部品を返します。

```ts
import { usableRadicals, withCorrectedStrokes } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";

const radicals = withCorrectedStrokes(RADKFILE.radicals);
const usable = usableRadicals(radicals, ["日", "月"]);
console.log(usable.size);           // => 48
console.log(usable.has("水"));      // => false
console.log(usableRadicals(radicals, []).size);   // => 253
```

No kanji in the index holds 日, 月 and 水, so a picker dims 水. With an empty selection all parts are usable.

索引には 日、月、水 をすべて含む漢字がないので、選択画面は 水 を薄くします。何も選んでいないときは、すべての部品が使えます。

### What a kanji is made of / 漢字を作る部品

```ts
import { radicalForm, radicalsInKanji } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";

const parts = radicalsInKanji(RADKFILE.radicals, "海").map((part) => radicalForm(part.radical));
console.log(JSON.stringify(parts));   // => ["𠂉","氵","毋","母"]
```

### The shape and the name of a part / 部品の形と名前

```ts
import { radicalForm } from "@johnmorrisdotca/bushu";
import { radicalName, radicalNameEntry, radicalNameForShape } from "@johnmorrisdotca/bushu/names";

console.log(radicalForm("汁"));        // => 氵
console.log(radicalName("汁"));        // => さんずい
console.log(radicalNameForShape("扌"));   // => てへん
console.log(JSON.stringify(radicalNameEntry("汁"))); // => {"name":"さんずい","romaji":"sanzui","meaning":"water","position":"へん","kangxi":85}
```

### Strokes / 画数

```ts
import { sortByStrokes, strokesOf } from "@johnmorrisdotca/bushu/strokes";

console.log(strokesOf("明"), strokesOf("海"));   // => 8 9
console.log(strokesOf("々"));                     // => null
console.log(JSON.stringify(sortByStrokes(["海", "明", "日"])));   // => ["日","明","海"]
```

## The data / データ

The radicals and their kanji come from RADKFILE and KRADFILE, the strokes from KANJIDIC2 and the school names from Kanji alive. Each is its own entry point, so a page loads only what it uses. [The data, limits and theming](docs/guides/reference.md) lists what each holds and how it is made.

部首とその漢字は RADKFILE と KRADFILE、画数は KANJIDIC2、学校で習う名前は Kanji alive のデータです。それぞれ別の入口なので、ページは使うものだけを読み込みます。内容と作り方は[データ、上限、見た目](docs/guides/ja/reference.md)にあります。

## Shapes and names / 形と名前

RADKFILE keys 26 shapes by a whole kanji that holds them, such as 汁 for 氵. Keep the key for lookup and ask `radicalForm(key)` before drawing it. All the stand-ins and their school names are in [Keep lookup keys and display shapes distinct](docs/guides/shapes-and-names.md).

RADKFILE は 26 の形を、それを含む漢字で表します。たとえば 氵 のキーは 汁 です。検索にはキーを使い、表示する前に `radicalForm(key)` で形を調べます。代わりの字と学校で習う名前の一覧は[検索キーと表示形を使い分ける](docs/guides/ja/shapes-and-names.md)にあります。

## Find radicals by kind / 種類で部首を探す

Every radical has one or more of 26 kinds, chosen by hand from what it means. `findRadicals` takes a shape, a Japanese name, its romaji, an English meaning, or a kind in English or Japanese, and returns RADKFILE keys for `kanjiForRadicals`. The kinds are this package's own reading, not part of RADKFILE or Kanji alive.

どの部首にも、意味をもとに手作業で決めた種類が、26 種類の中から1つ以上付いています。`findRadicals` は、形、日本語の名前、そのローマ字、英語の意味、英語か日本語の種類名を受け取り、`kanjiForRadicals` に渡せる RADKFILE のキーを返します。この分類はこのパッケージ独自のもので、RADKFILE や Kanji alive のものではありません。

```ts
import { kanjiForRadicals } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";
import { findRadicals, radicalTags } from "@johnmorrisdotca/bushu/tags";

findRadicals("plants"); // ["屮", "艾", "支", "木", ...]
findRadicals("さんずい"); // ["汁"]
radicalTags("汁"); // ["water"]
kanjiForRadicals(RADKFILE.radicals, [findRadicals("雨")[0]!]); // the kanji that hold 雨
```

## The picker / 選択画面

`mountBushu(host, options)` from `@johnmorrisdotca/bushu/picker` draws the chosen parts, the matches, the card of a kanji and the grid by stroke count. The `<bushu-picker>` element takes `lang`, `parts`, `kanji`, `limit`, `size`, `width`, `theme` and `label`. Options, methods and events are in [The picker and its element](docs/guides/picker.md). In `parts` and `toggle`, `阝` selects おおざと (as in 邦). For こざとへん (as in 阡), write `阡`.

`@johnmorrisdotca/bushu/picker` の `mountBushu(host, options)` は、選んだ部品、結果、漢字のカード、画数順の一覧を描きます。`<bushu-picker>` 要素には `lang`、`parts`、`kanji`、`limit`、`size`、`width`、`theme`、`label` を指定できます。オプション、メソッド、イベントは[選択画面と要素](docs/guides/ja/picker.md)にあります。`parts` と `toggle` では、`阝`を指定すると、おおざと（「邦」の阝）が選ばれます。こざとへん（「阡」の阝）を選ぶには、`阡`と指定してください。

## Python / Python版

The same radical index, names and search for Python 3.10 and later, with no dependencies. See [python/README.md](python/README.md) and the [Python guide](docs/guides/python.md).

同じ部首のデータ、名前、検索を Python 3.10 以降でも使えます。ほかのパッケージは不要です。[python/README.md](python/README.md) と [Python のガイド](docs/guides/ja/python.md)をご覧ください。

```sh
pip install bushu
```

```text
import bushu

print(bushu.kanji_for_radicals(["日", "月"])[:6])
```

## API

The [documentation](https://johnmorrisdotca.github.io/bushu/docs/) provides paired guides, local search and checked examples. The [API index](https://johnmorrisdotca.github.io/bushu/api.html) retains export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/bushu/docs/)には英語と日本語の説明、ページ内検索、動作を確認した例があります。[API の索引](https://johnmorrisdotca.github.io/bushu/api.html)では、エクスポートごとのアンカーをそのまま使えます。

Every export of every entry point, with its signature and its doc comment, is in the
[API reference](https://johnmorrisdotca.github.io/bushu/api.html), made from the source when the site is built so it cannot fall behind the code.

すべての入口のすべてのエクスポートは、シグネチャと説明コメント付きで [API リファレンス](https://johnmorrisdotca.github.io/bushu/api.html)にあります。サイトのビルド時にソースから作るので、コードとずれません。

### Entry points / 入口

| Import / 読み込み | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/bushu` | The lookup and the shapes: `kanjiForRadicals`, `usableRadicals`, `radicalGroups`, `orderChosen`, `radicalsInKanji`, `radicalForm`, `withCorrectedStrokes`. No data and no page.<br>検索と形の関数です。データもページもありません。 |
| `@johnmorrisdotca/bushu/radkfile` | The data: 253 radicals and their kanji, from RADKFILE and KRADFILE.<br>データです。RADKFILE と KRADFILE の 253 の部首とその漢字があります。 |
| `@johnmorrisdotca/bushu/names` | The names a school teaches: `radicalName`, `radicalNameEntry`, `radicalNameForShape`, `radicalNameCount`.<br>学校で習う名前です。 |
| `@johnmorrisdotca/bushu/tags` | Radicals by kind of meaning: `TAGS`, `radicalTags`, `findRadicals`.<br>意味の種類で部首を探します。 |
| `@johnmorrisdotca/bushu/strokes` | The strokes of every kanji: `strokesOf`, `sortByStrokes`.<br>すべての漢字の画数です。 |
| `@johnmorrisdotca/bushu/picker` | The picker for a page: `mountBushu`, `loadBushuData`, its words and its style.<br>ページ用の選択画面と、その言葉とスタイルです。 |
| `@johnmorrisdotca/bushu/element` | The `<bushu-picker>` class alone.<br>`<bushu-picker>` のクラスだけです。 |
| `@johnmorrisdotca/bushu/element/define` | Defines the `<bushu-picker>` tag on the page.<br>ページに `<bushu-picker>` タグを登録します。 |

The calls to learn first are listed in [The data, limits and theming](docs/guides/reference.md).

最初に覚える関数の一覧は[データ、上限、見た目](docs/guides/ja/reference.md)にあります。

## Theming / 見た目の設定

The picker is coloured by custom properties on `.bushu`, follows the device's light or dark setting, and `data-theme` on `<html>` forces one. Every property and its two values are in [the reference](docs/guides/reference.md). A `<bushu-picker>` inside a shadow root does not see the page's `data-theme`: give it `theme`.

選択画面の色は `.bushu` のカスタムプロパティで決まります。端末の明暗の設定に合わせ、`<html>` の `data-theme` でどちらかに固定できます。すべてのプロパティと2つの値は[リファレンス](docs/guides/ja/reference.md)にあります。シャドウルートの中の `<bushu-picker>` には、ページの `data-theme` が届きません。`theme` 属性を指定してください。

```css
#find { --bp-chosen: #8a1c1c; --bp-chosen-ink: #fff; }
```

## Limits / 制限

The index covers 253 radicals and the 6,355 kanji of JIS X 0208. A picker draws 120 matches unless `limit` says, and reports the complete count. Every limit is in [the reference](docs/guides/reference.md).

索引にあるのは、253 の部首と JIS X 0208 の 6,355 の漢字です。選択画面は `limit` の指定がなければ 120 件を表示し、全体の件数も示します。すべての上限は[リファレンス](docs/guides/ja/reference.md)にあります。

## Accessibility / アクセシビリティ

Every part and kanji is a labelled native button, the count is a polite live region, a part that leads nowhere is disabled, touch targets are at least 44 pixels and nothing animates. The details are in [Accessibility, browsers and languages](docs/guides/access.md).

部品と漢字はすべてラベル付きの標準ボタンです。件数は控えめに読み上げ、先がない部品は無効になります。タッチ領域は44ピクセル以上で、動く表現はありません。詳しくは[アクセシビリティ、ブラウザー、言語](docs/guides/ja/access.md)をご覧ください。

## Browser and runtime support / 対応するブラウザーと実行環境

ES2022 modules; the picker needs a DOM and CSS container queries. It is played in Chromium and WebKit; Firefox is not in that run. Node 22 and later. See [the details](docs/guides/access.md).

ES2022 モジュールです。選択画面には DOM と CSS コンテナクエリが必要です。Chromium と WebKit で操作を確認しています。Firefox はその対象に入っていません。Node は 22 以降です。[詳しい説明](docs/guides/ja/access.md)もご覧ください。

## Languages / 言語

English, Japanese and French. **Japanese and French: included; not yet reviewed by a native reader. Corrections welcome.** To fix a string, use the [issue template](https://github.com/johnmorrisdotca/bushu/issues/new?template=fix-a-translation.md). See [the details](docs/guides/access.md).

英語、日本語、フランス語に対応しています。**日本語とフランス語は入っていますが、母語話者の確認はまだです。直すところがあれば歓迎します**。文字列を直すときは [issue テンプレート](https://github.com/johnmorrisdotca/bushu/issues/new?template=fix-a-translation.md)を使ってください。[詳しい説明](docs/guides/ja/access.md)もご覧ください。

## Roadmap / 今後の予定

1.0.0 is complete as far as it goes. What could come next is listed in [The name, the roadmap and development](docs/guides/about.md).

1.0.0 は、今の範囲で完成しています。次に考えられることは[名前、今後の予定、開発](docs/guides/ja/about.md)にあります。

## Architecture / 構成

The lookup, generated data and browser picker are explained in the [architecture guide](docs/guides/architecture.md), with the full original source tree and build description preserved there.

検索、生成したデータ、ブラウザーの選択画面の仕組みは[構成の説明](docs/guides/architecture.md)にあります。元のソース一覧とビルドの説明もそこに残しています。

<a name="the-name"></a>

## The name / 名前の由来

*Bushu* (部首, 「ぶしゅ」) is Japanese for a radical, the part of a kanji that a dictionary files it under. The sources for the word are in [The name, the roadmap and development](docs/guides/about.md).

*Bushu*（部首、ぶしゅ）は、辞書で漢字を分類するときの部分です。言葉の出典は[名前、今後の予定、開発](docs/guides/ja/about.md)にあります。

## Where it comes from, and where it is used / 出典と利用先

The code is this package's own. The data is not, and the licence of each part is in [NOTICE.md](./NOTICE.md) and at the top of each data file:

コードはこのパッケージ独自のものです。データは違います。各部分のライセンスは [NOTICE.md](./NOTICE.md) と各データファイルの先頭にあります。

- **The radicals, their kanji and the strokes** are RADKFILE, KRADFILE and KANJIDIC2, the property of the Electronic Dictionary Research and Development Group (https://www.edrdg.org/), used under the Creative Commons
  **部首、その漢字、画数**は RADKFILE、KRADFILE、KANJIDIC2 のもので、Electronic Dictionary Research and Development Group（https://www.edrdg.org/）が権利を持ちます。Creative Commons 表示-継承 4.0 ライセンスと同グループの条件（https://www.edrdg.org/edrdg/licence.html）に従って使っています。RADKFILE と KRADFILE の作者は Michael Raine、James Breen と同グループです。このパッケージのデータはそこから作ったもので、同じライセンスで共有します。
- **The school names of the radicals** are from the radicals table of Kanji alive, by Harumi Hibino Lory and Arno Bosse (University of Chicago, https://kanjialive.com), under the Creative Commons Attribution 4.0 licence. They are changed from the original: matched to RADKFILE's radicals and trimmed.
  **部首の学校で習う名前**は、Harumi Hibino Lory と Arno Bosse（シカゴ大学、https://kanjialive.com）による Kanji alive の部首表のもので、Creative Commons 表示 4.0 ライセンスです。RADKFILE の部首に合わせ、削るという変更を加えています。
- **EDRDG asks that its files are kept current**, so the data is made again from the newest files every month by a workflow that opens a branch when they change, and a program built on this package should take the newest release.
  **EDRDG はファイルを最新に保つことを求めています。** そのため、毎月ワークフローが最新のファイルからデータを作り直し、変化があればブランチを作ります。このパッケージで作るプログラムは、最新のリリースを使ってください。

Bushu was written for the kanji lookup of UmaKuma, a Japanese study app by the same author. Using it somewhere? [Tell us](https://github.com/johnmorrisdotca/bushu/issues/new?template=add-my-project.md).

Bushu は、同じ作者の日本語学習アプリ UmaKuma の漢字検索のために作りました。どこかで使っていたら、[教えてください](https://github.com/johnmorrisdotca/bushu/issues/new?template=add-my-project.md)。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Bushu is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Bushu は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Bushu.** All the demos share one header and footer and link to each other.

**このパッケージは Bushu です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

```sh
pnpm install
pnpm check          # Biome, strict types, build, coverage, packed package and source size
pnpm test:coverage  # run Vitest and check the four coverage floors
pnpm test:package   # pack, install and import it as somebody who installed it would
pnpm test:demo      # Playwright in Chromium and WebKit, with screenshot and axe checks
pnpm docs:check     # typecheck and run the API and guide examples
pnpm docs:site      # build the demo, docs and local search index
pnpm site           # build the demo into site/, as the Pages workflow publishes it
pnpm test:readme    # type-check and run every example in this README against the built package
pnpm test:usage     # build and run every way of using the package, as npm packs it
pnpm screenshots:readme   # build the demo and retake the pictures in docs/images
pnpm data           # make the data again from EDRDG's files and Kanji alive's (needs the network)
```

Biome uses the shared kazoku-ui settings. Vitest checks the package and data parsers against floors for lines, branches, functions and statements. Playwright compares screenshots in the Linux CI image and checks the demo and docs with axe.

Biome は kazoku-ui の共通設定を使います。Vitest はパッケージとデータの解析処理を対象に、行・分岐・関数・文のカバレッジの下限を確認します。Playwright は CI の Linux イメージでスクリーンショットを比較し、デモとドキュメントを axe で検査します。

## Contributing / 参加する

See [CONTRIBUTING.md](./CONTRIBUTING.md). The commands are under [Development](#development--開発).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。コマンドは[開発](#development--開発)にあります。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A security problem is for the [security policy](./SECURITY.md), not a public issue.

[行動規範](./CODE_OF_CONDUCT.md)を守ってください。セキュリティの問題は、公開の issue ではなく[セキュリティポリシー](./SECURITY.md)に従って知らせてください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md). The latest release is 1.5.1.

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。最新のリリースは 1.5.1 です。

## Licence / ライセンス

The code is [MIT](./LICENSE) © John Morris. The data is other people's work, under their own terms: Creative Commons Attribution-ShareAlike 4.0 for the radicals, their kanji and the strokes (the Electronic Dictionary Research and Development Group), and Creative Commons Attribution 4.0 for the
school names (Kanji alive). [NOTICE.md](./NOTICE.md) says which file is which, credits each as its licence asks, and says what that asks of a project that uses it.

コードは [MIT](./LICENSE) © John Morris です。データはほかの方々の著作物で、それぞれの条件に従います。部首、その漢字、画数は Creative Commons 表示-継承 4.0（Electronic Dictionary Research and Development Group）、学校で習う名前は Creative Commons 表示 4.0（Kanji alive）です。どのファイルがどれに当たるか、各ライセンスに沿った表示、利用するプロジェクトに求められることは [NOTICE.md](./NOTICE.md) にあります。
