---
title: Plain HTML and CDNs
section: how-to
order: 30
description: Put a radical picker on a plain page with one module script from jsDelivr or unpkg.
---

A page needs no build step: one module script from a CDN defines the `<bushu-picker>` element, and the tag draws the picker.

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

## Notes

- Use `<script type="module">`. The package is ES modules.
- The address names the major version (`@1`), so a new major version never replaces yours by itself.
- The demo's "Put it in your page" writes the tag for the parts and the size you choose.
