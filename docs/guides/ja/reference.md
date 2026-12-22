---
title: データ、上限、見た目
section: explanation
order: 13
description: 各入口の内容、最初に覚える呼び出し、色、上限です。
---

## データ

| 入口 | 内容 | 元のデータ |
| --- | --- | --- |
| `@johnmorrisdotca/bushu/radkfile` | `RADKFILE.radicals` に 253 の部首、画数、含まれる漢字があります。`RADKFILE.unicode` は代わりの字を Unicode の形に対応させます。`RADKFILE.sources` は出どころを記録します。 | RADKFILE と KRADFILE |
| `@johnmorrisdotca/bushu/names` | `radicalName`、`radicalNameEntry`、`radicalNameForShape`、`radicalNameCount`、`RADICAL_NAMES` | Kanji alive |
| `@johnmorrisdotca/bushu/tags` | 意味の種類で部首を探します。`TAGS`、`radicalTags`、`findRadicals`。 | このパッケージの手作業 |
| `@johnmorrisdotca/bushu/strokes` | `strokesOf`、`sortByStrokes`、画数ごとにまとめた `KANJI_STROKES` | KANJIDIC2 |

入口が分かれているので、ページは使うものだけを読み込みます。どのデータファイルにも、元のファイル、取得元、SHA-256、ファイル自身の日付が書かれていて、テストが [NOTICE.md](../../../NOTICE.md) の数字と照らし合わせます。`pnpm data:radkfile` は EDRDG のファイルから部首と画数を、`pnpm data:names` は名前を作り直します。どちらも同じ入力から同じ結果になります。

## 最初に覚える呼び出し

| 呼び出し | 働き |
| --- | --- |
| `kanjiForRadicals(radicals, chosen)` | 選んだ部品をすべて含む漢字。 |
| `usableRadicals(radicals, chosen)` | 残りをさらに絞れる部品。選択画面で明るいままにする部品です。 |
| `radicalsInKanji(radicals, kanji)` | 漢字を作る部品。 |
| `radicalGroups(radicals)` | 一覧。部品を画数ごとに、少ない順にまとめます。 |
| `radicalForm(key)` | RADKFILE のキーに対して、人が目にする形（汁 なら 氵）。 |
| `radicalName(key)` | Kanji alive の表の名前（さんずいなど）。名前のないキーは `null`。 |
| `sortByStrokes(kanji)` | 漢字を画数の少ない順に。 |
| `mountBushu(host, options)` | どの要素にも置ける選択画面。ハンドルには `toggle`、`clear`、`select`、`destroy` があります。 |

## 見た目の設定

特定のブランドの色はありません。選択画面の色は `.bushu` のカスタムプロパティで決まり、変えたいものだけを設定します。端末の明暗の設定に合わせ、`<html>` の `data-theme="light"` か `"dark"` で固定できます。

| プロパティ | 色を付けるもの | 明るい | 暗い |
| --- | --- | --- | --- |
| `--bp-ink` | 文字とフォーカスの枠 | `#1f2320` | `#ece8dc` |
| `--bp-muted` | 選んだ部品の下の言葉と画数の見出し | `#6b6f68` | `#a09d93` |
| `--bp-rule` | 枠線 | `#ddd6c6` | `#3a3d38` |
| `--bp-surface` | 箱の背景 | `#fbf8f1` | `#1d201e` |
| `--bp-chosen` | 選んだ部品と、カードを開いた漢字 | `#2f5d4a` | `#6fcf97` |
| `--bp-chosen-ink` | 選んだ部品の文字 | `#f3efe4` | `#14211a` |
| `--bp-accent` | 警告用に確保 | `#b5452c` | `#ff8a6b` |

```css
#find { --bp-chosen: #8a1c1c; --bp-chosen-ink: #fff; }
```

デモのページが実例です。色は、どの姉妹パッケージのデモでも同じファイルである `@johnmorrisdotca/kazoku-ui/family.css` です。選択画面は日本語用のフォント（Hiragino Sans、Yu Gothic、Noto Sans CJK JP）を指定しています。𠆢、𠂉、⺌ などの形には、その字があるフォントが必要です。

## 制限

どれもテストで確認していて、名前のあるものはエクスポートしています。

| 上限 | 値 | 場所 |
| --- | --- | --- |
| 部首 | 253 | `RADKFILE.radicals` |
| 索引の漢字 | 6,355（JIS X 0208 の範囲。JIS X 0212 以降はありません） | `RADKFILE`、`KANJI_STROKES` |
| 形に直して表示する代わりの字 | 26 | `RADICAL_FORMS` |
| 学校で習う名前がある部首 | 253 のうち 228 | `radicalNameCount` |
| 選択画面が表示する結果 | `limit` の指定がなければ 120 | `BUSHU_RESULT_LIMIT` |
| 画数 | 漢字は 1 から 30、部首は 1 から 17 | `KANJI_STROKES`、`RADKFILE` |

RADKFILE は、一般的な字形で目に見える部品を索引にしています。253 の項目には、214 の康熙部首以外の部品もあります。対象は JIS X 0208 の漢字だけです。
選択画面は `limit` までの結果を表示し、全体の件数を示します。
