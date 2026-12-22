---
title: その他の使用例
section: how-to
order: 12
description: 形で選ぶ、検索ルート、イベント、遅延読み込み、見た目の例です。
---

## 目に見える形で選ぶ

検索には RADKFILE のキーを使います。氵 のような表示の形は、先にキーに直します。選択画面はこれを自動で行います。阝 は、邦 と 阡 のキーごとに漢字の一覧が違うので、区別を保ってください。

```ts
import { RADICAL_FORMS, kanjiForRadicals, withCorrectedStrokes } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";

const radicals = withCorrectedStrokes(RADKFILE.radicals);
const keysOfShape = (shape: string) => Object.entries(RADICAL_FORMS).filter(([, form]) => form === shape).map(([key]) => key);

console.log(JSON.stringify(keysOfShape("氵")));                      // => ["汁"]
console.log(kanjiForRadicals(radicals, ["氵"]).length);               // => 0
console.log(kanjiForRadicals(radicals, keysOfShape("氵")).length);    // => 364
console.log(JSON.stringify(keysOfShape("阝")));                      // => ["邦","阡"]
```

## 何も保存しない検索ルート

データはそのまま読み込めるので、サーバーにはデータベースも状態も要りません。検索は集合の共通部分を取るだけです。

```ts
import { kanjiForRadicals, withCorrectedStrokes } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";
import { sortByStrokes } from "@johnmorrisdotca/bushu/strokes";

const radicals = withCorrectedStrokes(RADKFILE.radicals);

/** GET /kanji?parts=日月 answers { count: 31, kanji: ["明", "胆", …] }. */
function handle(url: URL): Response {
  const parts = [...(url.searchParams.get("parts") ?? "")];
  const kanji = parts.length === 0 ? [] : sortByStrokes(kanjiForRadicals(radicals, parts));
  return Response.json({ count: kanji.length, kanji: kanji.slice(0, 50) });
}

const answer = await handle(new URL("https://example.test/kanji?parts=日月")).json();
console.log(answer.count, JSON.stringify(answer.kanji.slice(0, 3)));   // => 31 ["明","胆","胛"]
```

## ページの選択画面のイベントを受け取る

```ts no-run
import { loadBushuData, mountBushu, type BushuEventDetail } from "@johnmorrisdotca/bushu/picker";

const host = document.getElementById("find")!;
const picker = mountBushu(host, { ...(await loadBushuData()), language: "en", chosen: ["日"] });
host.addEventListener("bushu-change", (event) => console.log((event as CustomEvent<BushuEventDetail>).detail.matches));
picker.toggle("月");   // the same as a tap on 月
picker.destroy();      // when the page removes it
```

## 必要になってからデータを読み込む

部首の索引は別に読み込むので、押されたときだけ表示するページでは、読み込みをあとに回せます。

```ts no-run
const button = document.querySelector("button")!;
button.addEventListener("click", async () => {
  const { RADKFILE } = await import("@johnmorrisdotca/bushu/radkfile");
  const { kanjiForRadicals } = await import("@johnmorrisdotca/bushu");
  console.log(kanjiForRadicals(RADKFILE.radicals, ["口", "木"]).length);
});
```

## 見た目を変える

```css
bushu-picker { --bp-chosen: #8a1c1c; --bp-chosen-ink: #fff; --bp-surface: #fffdf7; }
```
