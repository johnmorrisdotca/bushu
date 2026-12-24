---
title: iframe で埋め込む
section: how-to
order: 31
description: 1つの iframe で、ほかのサイトに部首の選択画面を表示します。
---

埋め込み用のページは、URL の指定どおりに選択画面を1つ表示します。自分のページにスクリプトは要りません。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Bushu in an iframe</title>
  </head>
  <body>
<iframe src="https://johnmorrisdotca.github.io/bushu/embed/?parts=%E6%97%A5%E6%9C%88&size=medium&lang=en" title="Bushu" width="480" height="940" style="border: 0; max-width: 100%" loading="lazy"></iframe>
  </body>
</html>
```

| 指定 | 値 | 指定しないとき |
| --- | --- | --- |
| `parts` | 選んでおく部品（例: `日月`） | 何も選びません |
| `kanji` | カードを開いておく漢字1字 | カードは開きません |
| `size` | `small`、`medium`、`large` | `medium` |
| `lang` | `en`、`ja`、`fr` | 英語 |

すべての指定は、[部首の選択画面の埋め込み（英語）](../../embeds.md)を見てください。データは CC BY-SA 4.0 と CC BY 4.0 で、埋め込み用のページの下に出典が表示されます。
