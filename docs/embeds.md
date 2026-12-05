# Radical picker embeds

The shared builder covers every observed attribute and explicitly explains host-only data/callback options. Choose parts, an initial kanji, the result limit, language, size, width, theme and label. All settings stay in the URL, including cleared defaults. Copied imports use the installed package's major version.

The `parts`, `kanji`, `limit`, `size`, `width`, `theme`, `label` and native `lang` properties reflect their attributes. Lookup attributes override the corresponding host `options`. Removing one restores its host setting or default. Use `parts=""` to keep an explicitly empty selection. Replacing `parts` applies the full selection and emits one `bushu-change` if the selection differs.

`picker` is the mount handle after loading. `definePicker(tagName?, registry?)` is idempotent and server-safe. Custom names receive a subclass. `options` accepts host radicals, names, strokes and callbacks. Callback and appearance changes preserve the current selection. Changing the radical index mounts a new picker with the provided initial settings.

The default picker loads its bundled data on connection. A load failure displays a localized status and emits `bushu-error`. All four events bubble across shadow roots and carry JSON-safe detail.

| Event | Detail |
| --- | --- |
| `bushu-change` | `{ chosen, matches, kanji, parts }` after a change to the selected parts. |
| `bushu-pick` | `{ chosen, matches, kanji, parts }` when a kanji card opens. |
| `bushu-load` | `{ chosen, matches }` when the element's mount handle is ready. |
| `bushu-error` | `{ message }` with the underlying error text. |

`matches` is the total count. The mount handle's `matches()` returns the array. Frames forward `{ type, detail }`. Verify both `event.origin` and `event.source` before accepting a message.

The frame validates enum values, bounded widths/limits, radical characters and a single starting kanji, ignoring invalid query fields. It has noindex, a device colour-scheme, transparent margins and no document scrolling; the picker's results and radical grid keep their deliberate inner scrolling. It loads only local package modules and reads no browser storage. Themes use the original palettes, scoped to this element, so mixed themes can share a page. Label restores the native picker role/name when removed, and widths restore the original inline width.
