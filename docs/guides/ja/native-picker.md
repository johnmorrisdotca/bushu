---
title: 標準の選択画面を操作する
section: how-to
order: 5
description: 標準の操作、表示件数、コールバック、後始末を使います。
---

## 表示を操作するハンドルを保つ

```ts no-run
import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";
const host=document.createElement("div");
document.body.append(host);
const picker=mountBushu(host,{...await loadBushuData(),chosen:["汁"],limit:60,onChange:detail=>console.log(detail.chosen,detail.matches)});
picker.toggle("田");
picker.select("海");
picker.set({language:"ja",limit:120});
console.log(picker.chosen(),picker.matches().length);
picker.clear();
picker.destroy();
```

`toggle`と`remove`には、キーや対応する表示形を渡せます。`阝`を指定すると、おおざと（「邦」の阝）が選ばれます。こざとへん（「阡」の阝）を選ぶには、`阡`と指定してください。`toggle`で選択できる部品を加えたり、選択済みの部品を取り消したりできます。`select(null)`は漢字のカードを閉じます。`set`では言語、表示件数、名前、画数、選択した部品の配列`chosen`を更新できます。初期選択や一括更新では、不明なキーや重複を除きます。候補が0件になる組み合わせも指定できます。独自の部品データは最初の表示時に渡します。

## 結果と表示の後始末

表示件数の初期値は120です。`matches()`は現在の候補を全て配列で返します。イベントやコールバックの`matches`には候補の総数が入ります。名前と画数のコールバックは任意です。言語を指定しない場合は、最も近い`lang`属性に従います。表示先を取り除くときは`destroy()`を呼びます。
