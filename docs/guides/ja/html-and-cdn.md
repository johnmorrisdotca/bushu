---
title: 素の HTML と CDN
section: how-to
order: 30
description: jsDelivr か unpkg のスクリプト1つで、素のページに部首の選択画面を置きます。
---

ビルドは要りません。CDN のモジュールスクリプト1つで `<bushu-picker>` 要素が使えるようになり、タグを書くと選択画面が表示されます。

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Bushu from jsDelivr</title>
  </head>
  <body>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/bushu@1/dist/element-define.js"></script>
<bushu-picker parts="日 月" size="medium" lang="en"></bushu-picker>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Bushu from unpkg</title>
  </head>
  <body>
<script type="module" src="https://unpkg.com/@johnmorrisdotca/bushu@1/dist/element-define.js"></script>
<bushu-picker parts="日 月" size="medium" lang="en"></bushu-picker>
  </body>
</html>
```

## 注意

- `<script type="module">` を使います。このパッケージは ES モジュールです。
- URL にはメジャーバージョン（`@1`）を書きます。次のメジャーバージョンに勝手に切り替わることはありません。
- デモの「自分のページに入れる」で部品とサイズを選ぶと、そのタグが表示されます。
