---
title: "Python"
section: how-to
order: 35
description: "Use Bushu from Python: the same radical index, names and search, with no dependencies."
---

## Install

```sh
pip install bushu   # Python 3.10 and later
```

There are no dependencies, and one wheel serves Linux, macOS and Windows.

## Use it

```text
import bushu

parts = [bushu.radical_key("氵"), bushu.radical_key("目")]
print(bushu.kanji_for_radicals(parts))
print(bushu.radical_name("汁"))  # さんずい
print(bushu.find_radicals("water"))
```

Function names are snake_case, results are plain Python values and frozen dataclasses, and the functions use the package's RADKFILE data unless you pass your own list of `Radical`.

## Differences from the JavaScript package

The picker, the web element and their words stay in JavaScript. The list of radicals is the last argument and may be left out: `kanjiForRadicals(RADKFILE.radicals, chosen)` is `kanji_for_radicals(chosen)`. `radical_key` turns a shape such as 氵 into its key, as the picker does.

The comparison with jamdict and the data's licences are in [python/README.md](https://github.com/johnmorrisdotca/bushu/tree/main/python#readme).
