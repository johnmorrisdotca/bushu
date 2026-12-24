---
title: Vite と webpack
section: how-to
order: 32
description: パッケージをインストールして、Vite や webpack のプロジェクトで部首の選択画面を使います。
---

インストールします。

```sh
npm install @johnmorrisdotca/bushu
```

## Vite

HTML ファイルです。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Bushu with Vite</title>
  </head>
  <body>
    <div id="picker" style="max-width: 480px"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

スクリプトです。

```ts no-check
import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";

// <div id="picker" style="max-width: 480px"></div>
const data = await loadBushuData();
mountBushu(document.getElementById("picker"), { ...data, chosen: ["日", "月"], language: "en" });
```

## webpack

要素はスクリプトで作るので、HTML に書いておく必要はありません。

```js no-check
import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
loadBushuData().then((data) => mountBushu(box, { ...data, chosen: ["日", "月"], language: "en" }));
```

設定ファイルです。

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
