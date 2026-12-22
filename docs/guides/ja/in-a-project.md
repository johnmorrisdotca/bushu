---
title: プロジェクトで Bushu を使う
section: how-to
order: 11
description: 検索だけを使う方法、選択画面、タグ、Angular の例です。
---

## 検索だけを使う

```ts
import { kanjiForRadicals, orderChosen, radicalGroups, radicalsInKanji, usableRadicals, withCorrectedStrokes } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";
import { sortByStrokes } from "@johnmorrisdotca/bushu/strokes";

const radicals = withCorrectedStrokes(RADKFILE.radicals);   // 舛 filed under six strokes
radicalGroups(radicals);                                    // [{ strokes: 1, radicals: ["一", "｜", …] }, …] the grid
const chosen = orderChosen(radicals, ["月", "日"]);         // ["日", "月"], in the grid's order
sortByStrokes(kanjiForRadicals(radicals, chosen));          // the matches, fewest strokes first
radicalsInKanji(radicals, "明").map((part) => part.radical); // ["日", "月"]: what a kanji is made of
```

渡したデータは変えません。どの関数も新しい値を返します。部首を使う関数は、部首を引数で受け取ります。そのためページは、必要になったときだけデータを読み込めて（`import("@johnmorrisdotca/bushu/radkfile")`）、バンドラーは残りを省けます。

## ページに選択画面を置く

```ts no-run
import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";

const host = document.getElementById("find")!;
const picker = mountBushu(host, { ...(await loadBushuData()), language: "ja" });
host.addEventListener("bushu-pick", (event) => console.log((event as CustomEvent).detail.kanji, (event as CustomEvent).detail.parts));
picker.toggle("氵");   // by its shape or its RADKFILE key (汁): the same part
```

`loadBushuData()` は部首、名前、画数を読み込みます。表示したいものだけを `mountBushu` に渡すこともできます。`{ radicals }` だけなら、名前なしの一覧を描き、結果は辞書の順です。

## タグ

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/bushu@1/dist/element-define.js"></script>
<bushu-picker parts="氵 日" limit="40"></bushu-picker>
<script>
  document.querySelector("bushu-picker").addEventListener("bushu-change", (event) => console.log(event.detail.chosen, event.detail.matches));
</script>
```

バンドラーを使う場合は、ブラウザーで動くコードで一度 `import "@johnmorrisdotca/bushu/element/define"` を読み込むと、`<bushu-picker>` をフレームワーク内でもほかのタグと同じように使えます。コンパイラーにはカスタム要素だと伝え、イベントは `addEventListener` で受け取ります。サーバー側で描画するフレームワークでは、クライアントコンポーネントから読み込むか、effect の中で `mountBushu` を呼びます。戻り値のハンドルには `destroy()` があります。

## Angular

```ts no-check
import { CUSTOM_ELEMENTS_SCHEMA, Component } from "@angular/core";
import "@johnmorrisdotca/bushu/element/define";

@Component({
  selector: "app-finder",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<bushu-picker lang="en" (bushu-pick)="kanji = $any($event).detail.kanji"></bushu-picker> {{ kanji }}`,
})
export class FinderComponent {
  kanji = "";
}
```
