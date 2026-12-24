---
title: 選択画面と要素
section: how-to
order: 15
description: オプション、メソッド、イベント、属性です。
---

## 選択画面

選択画面は `@johnmorrisdotca/bushu/picker` という入口なので、サーバーは読み込みません。`mountBushu(host, options)` は、任意の要素に次のものを描きます。

- **選んだ部品**（押すと外れます）とクリアボタン、すべてを含む漢字の数を示す行。
- **結果**。画数の少ない順で、専用の枠の中でスクロールします。`limit`（120）で切り、別の部品を選ぶように伝える行を出します。
- **漢字のカード**。漢字を押すと、漢字、画数、コピーボタン、部品を表示します。部品はここからも選べます。
- 画数ごとの**部品の一覧**。選んだ部品と一緒の漢字がない部品は薄くなり、押せません。

オプションは `radicals`（必須）、`names`、`strokes`、`language`、`limit`、`chosen`、`kanji`、`onChange`、`onPick` です。部品は RADKFILE のキーでも形でも指定できます。`阝`を指定すると、おおざと（「邦」の阝）が選ばれます。こざとへん（「阡」の阝）を選ぶには、`阡`と指定してください。ハンドルには `toggle`、`remove`、`clear`、`select`、`chosen`、`matches`、`set`、`destroy` があります。`bushu-change` と `bushu-pick` はバブルし、shadow root を越えます。`detail` は `{ chosen, matches, kanji, parts }` です。
イベントの `detail` の `matches` は件数です。配列全体は `picker.matches()` で取得します。

## 要素

```html
<bushu-picker lang="ja" parts="氵 日" kanji="海" limit="60"></bushu-picker>
```

要素は `lang`、`parts`、`kanji`、`limit`、`size`、`width`、`theme`、`label` の変化を見ています。ホストのデータやコールバックは `options` で指定します。検索の属性を外すと、対応するホストの設定か初期値に戻ります。
メソッドは `toggle(part)`、`clear()`、`select(kanji)` です。`parts` と `toggle` では、`阝`を指定すると、おおざと（「邦」の阝）が選ばれます。こざとへん（「阡」の阝）を選ぶには、`阡`と指定してください。`.picker` ハンドルは `bushu-load` のあとで使えます。オプションの優先順位、イベント、iframe は[埋め込みの仕様](../../embeds.md)をご覧ください。
`@johnmorrisdotca/bushu/element/define` は標準のタグを登録します。独自の名前で登録するときは、`@johnmorrisdotca/bushu/element` から `BushuPicker` か `definePicker` を読み込みます。タグは、ホストの部首データがなければ、接続されたときに自分のデータを読み込みます。
