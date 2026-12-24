---
title: 部首選択を埋め込む
section: how-to
order: 7
description: 標準の要素・フレーム・表示を選び、イベントを扱います。
---

## ビルダーから始める

ビルダーは、最初の部品や漢字、言語、大きさを指定して標準の選択画面を表示します。版を固定したiframe、要素、モジュール、フレームワークの形式を出力します。表示の設定は埋め込みに、独自の部品データとコールバックはページ側の設定に渡します。

```ts no-run
import "@johnmorrisdotca/bushu/element/define";
import { BushuPicker } from "@johnmorrisdotca/bushu/element";
const picker=new BushuPicker();
picker.setAttribute("parts","汁 田");
picker.setAttribute("lang","ja");
document.body.append(picker);
console.log(picker.tagName,picker.getAttribute("parts"));
picker.remove();
```

## イベント・登録・リンク

部品の選択が変わると`bushu-change`、漢字のカードが開くと`bushu-pick`が発生します。どちらにも選択した部品のキー、候補の総数、表示中の漢字とその部品が入ります。`bushu-load`で`picker`が使えるようになり、読み込みに失敗すると`bushu-error`が発生します。フレームのメッセージを受け取る前に`origin`と`source`を確認します。[埋め込みの詳しい仕様](../../embeds.md)も参照してください。

検索用の属性はページ側の設定より優先されます。属性を取り除くと、ページ側の設定または初期値に戻ります。`parts=""`を指定すると選択が空になります。`parts`に`阝`を指定すると、おおざと（「邦」の阝）が選ばれます。こざとへん（「阡」の阝）を選ぶには、`阡`と指定してください。独自のタグには`/element`の`definePicker`を使います。標準のタグには`/element/define`を読み込みます。
