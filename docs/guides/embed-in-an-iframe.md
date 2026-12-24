---
title: In an iframe
section: how-to
order: 31
description: Show the radical picker in another site with one iframe.
---

The embed page draws one picker from what its address says. It needs no script on your page.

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

| Setting | Values | Without it |
| --- | --- | --- |
| `parts` | the chosen parts, such as `日月` | nothing chosen |
| `kanji` | one kanji whose card is open | no card |
| `size` | `small`, `medium`, `large` | `medium` |
| `lang` | `en`, `ja`, `fr` | English |

See [radical picker embeds](../embeds.md) for every setting. The data is CC BY-SA 4.0 and CC BY 4.0, and the embed page shows its sources at the bottom.
