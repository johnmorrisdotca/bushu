---
title: "Python"
section: how-to
order: 35
description: "Python で Bushu を使う方法です。部首のデータ、名前、検索は JavaScript版と同じで、ほかのパッケージは不要です。"
---

## インストール

```sh
pip install bushu   # Python 3.10 以降
```

ほかのパッケージは必要ありません。Linux、macOS、Windows のどれでも同じ wheel が使えます。

## 使い方

```text
import bushu

parts = [bushu.radical_key("氵"), bushu.radical_key("目")]
print(bushu.kanji_for_radicals(parts))
print(bushu.radical_name("汁"))  # さんずい
print(bushu.find_radicals("water"))
```

関数の名前はスネークケースです。結果は Python の標準の型か、変更できない dataclass です。`Radical` の一覧を渡さなければ、パッケージに入っている RADKFILE のデータを使います。

## JavaScript版との違い

選択画面、`<bushu-picker>` 要素、画面の文言は JavaScript版だけにあります。部首の一覧を渡す引数は最後に移り、省略できます。`kanjiForRadicals(RADKFILE.radicals, chosen)` に当たるのは `kanji_for_radicals(chosen)` です。`radical_key` は、選択画面と同じように、「氵」などの形をキーに変換します。

jamdict との比較とデータのライセンスは [python/README.md](https://github.com/johnmorrisdotca/bushu/tree/main/python#readme)（英語と日本語）をご覧ください。
