# Bushu 部首

```python
import bushu

print(bushu.kanji_for_radicals(["日", "月"])[:6])
print(bushu.radical_form("汁"), bushu.radical_name("汁"))  # 氵 さんずい
print(bushu.strokes_of("明"))  # 8
```

Find a kanji by the parts it is made of: choose the parts you can see, and get the kanji that hold all of them. 253 parts, 6,355 kanji, their stroke counts and the Japanese names of the radicals. No dependencies.

見えている部品から漢字を探すライブラリーです。部品を選ぶと、そのすべてを含む漢字が返ります。253個の部品、6,355字の漢字、画数、部首の日本語名が入っています。ほかのパッケージは必要ありません。

```sh
pip install bushu   # Python 3.10+
```

The data and the answers are the same as those of the [JavaScript package](https://github.com/johnmorrisdotca/bushu).

データと結果は [JavaScript版](https://github.com/johnmorrisdotca/bushu)と同じです。

## Parts have keys / 部品のキー

RADKFILE, the source of the parts, names a few shapes that have no character of their own by a kanji that holds them: 汁 stands for 氵. `radical_key` takes the shape people see.

部品のデータである RADKFILE では、単独の文字がない形を、その形を含む漢字で表します。たとえば「汁」は「氵」を表します。見たままの形からキーを調べるには `radical_key` を使います。

```python
import bushu

parts = [bushu.radical_key("氵"), bushu.radical_key("目")]
print(bushu.kanji_for_radicals(parts))
print(bushu.radical_key("阝"))  # 邦, おおざと; こざとへん is 阡
```

## Narrow a search / 絞り込み

```python
import bushu

chosen = ["日", "月"]
usable = bushu.usable_radicals(chosen)  # parts that can still narrow the result
found = bushu.kanji_for_radicals(chosen)
print(bushu.sort_by_strokes(found)[:5])
print([r.radical for r in bushu.radicals_in_kanji("明")])
for group in bushu.radical_groups()[:2]:
    print(group.strokes, group.radicals)
```

## Names and kinds / 名前と種類

```python
import bushu

print(bushu.radical_name_entry("汁").meaning)
print(bushu.find_radicals("さんずい"))  # ['汁']
print(bushu.find_radicals("water")[:4])
print(bushu.find_radicals(tag="plant")[:4])
```

`find_radicals` takes a shape, a Japanese name, its romaji, an English meaning or a kind in English or Japanese. 228 of the 253 parts have a sourced name. A kind that does not exist raises `ValueError`; `bushu.tags()` lists them all.

`find_radicals` には、部品の形、日本語の名前、そのローマ字表記、英語の意味、種類（英語か日本語）を渡せます。253個の部品のうち228個に、出典のある名前が付いています。存在しない種類を指定すると `ValueError` になります。種類の一覧は `bushu.tags()` で分かります。

## Compared with jamdict / jamdict との比較

[jamdict](https://github.com/neocl/jamdict) 0.1a11.post2 with jamdict-data 1.5 also does this in Python, and it is a whole dictionary: words, readings, meanings and a part index of its own. Both were asked the same 5,000 pairs of parts on Python 3.13 on an Apple silicon Mac, 2026-12-25. The script is [compare/compare.py](https://github.com/johnmorrisdotca/bushu/blob/main/python/compare/compare.py).

[jamdict](https://github.com/neocl/jamdict) 0.1a11.post2 と jamdict-data 1.5 でも、Python でこの検索ができます。単語、読み、意味と独自の部品索引を持つ辞書ライブラリーです。2026年12月25日に、Apple シリコン搭載の Mac の Python 3.13 で、同じ5,000組の部品を両方で検索しました。スクリプトは [compare/compare.py](https://github.com/johnmorrisdotca/bushu/blob/main/python/compare/compare.py) です。

| | Bushu 0.1.0 | jamdict |
|---|---:|---:|
| Kanji that can be found / 検索できる漢字 | 6,355 | 13,108 |
| Words, and kanji readings and meanings / 単語、漢字の読みと意味 | no / なし | yes / あり |
| Searches a second / 1秒あたりの検索回数 | 9,000 | 26,000 |
| Import to first answer / 読み込みから最初の結果まで | 0.03 s | 0.07 s |
| Installed size / インストール後のサイズ | 0.3 MB | 310 MB |
| Japanese radical names / 部首の日本語名 | 228 / 253 | 86 / 253 |
| Search by kind / 種類での検索 | yes / あり | no / なし |
| Stroke counts / 画数 | yes / あり | yes / あり |

jamdict finds twice as many kanji and searches about three times as fast. If you need rare kanji, or a dictionary too, use jamdict.

検索できる漢字は jamdict が約2倍で、検索も約3倍速いです。珍しい漢字や辞書の機能が必要なら、jamdict を使ってください。

The two do not always agree. Among the 6,355 kanji both have, they list a different number of parts for 1,108 (jamdict fewer for 1,079, more for 29), and counting only the kanji both have, the two searches gave the same answer 3,218 times in 5,000. Neither is counted as right here: they are built from different copies of the part index. Bushu's is RADKFILE and KRADFILE as fetched on 2026-10-01.

両者の結果は、いつも同じとは限りません。共通する6,355字のうち1,108字は、割り当てられた部品の数が異なります（jamdict のほうが少ないもの1,079字、多いもの29字）。共通する漢字に限ると、5,000回の検索のうち結果が一致したのは3,218回でした。2つは元にした部品索引の版が異なるので、ここではどちらも正解とはしていません。Bushu は2026年10月1日に取得した RADKFILE と KRADFILE を使っています。

## Data and licences / データとライセンス

The code is MIT. The parts and their kanji are from RADKFILE and KRADFILE, the stroke counts from KANJIDIC2, all the property of the [Electronic Dictionary Research and Development Group](https://www.edrdg.org/) and used under CC BY-SA 4.0 and the [Group's licence](https://www.edrdg.org/edrdg/licence.html). The radical names are from [Kanji alive](https://kanjialive.com), CC BY 4.0. A page that shows these kanji or radicals should say where they are from; [NOTICE.md](https://github.com/johnmorrisdotca/bushu/blob/main/python/NOTICE.md), also in the package, has a line to use. `bushu.data_sources()` says which files the data was made from and when; take the newest release to keep it current.

コードは MIT ライセンスです。部品と漢字の対応は RADKFILE と KRADFILE、画数は KANJIDIC2 のもので、いずれも [Electronic Dictionary Research and Development Group](https://www.edrdg.org/) が権利を持ち、CC BY-SA 4.0 と[同グループの利用条件](https://www.edrdg.org/edrdg/licence.html)に従って使っています。部首の名前は [Kanji alive](https://kanjialive.com) のもので、CC BY 4.0 です。これらの漢字や部首を表示するページには出典を書いてください。パッケージにも入っている [NOTICE.md](https://github.com/johnmorrisdotca/bushu/blob/main/python/NOTICE.md) に、そのまま使える文があります。データの元ファイルと取得日は `bushu.data_sources()` で分かります。最新の状態を保つには、最新のリリースに更新してください。
