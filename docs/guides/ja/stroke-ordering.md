---
title: 部品と漢字を画数で並べる
section: how-to
order: 4
description: 舛の画数を補正し、部品と漢字全体の画数を区別します。
---

## 部品の画数を補正する

```ts
import { withCorrectedStrokes, radicalGroups, radicalStrokes } from "@johnmorrisdotca/bushu";
import { RADKFILE } from "@johnmorrisdotca/bushu/radkfile";
console.log(radicalStrokes("乞",2),radicalStrokes("舛",7));
console.log(radicalGroups(withCorrectedStrokes(RADKFILE.radicals)).map(group=>group.strokes));
```

元のデータはRADKFILEの画数を保ちます。KRADFILEでは、キーの乞は部品𠂉を表すため、2画のままです。補正表では舛を6画にします。`withCorrectedStrokes`は、同じ順で新しい項目を返します。

## 漢字の候補を並べる

```ts
import { strokesOf, sortByStrokes } from "@johnmorrisdotca/bushu/strokes";
console.log(strokesOf("海"),strokesOf("𠀀"),sortByStrokes(["海","一","水"]));
```

漢字の画数は、同梱したKANJIDIC2由来の索引です。索引の外では`strokesOf`はnullです。同じ画数は入力の順を保ち、不明な文字は最後に並びます。返す配列は新しいものです。
