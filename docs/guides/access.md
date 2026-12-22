---
title: Accessibility, browsers and languages
section: explanation
order: 14
description: What the picker does for readers, where it runs and which languages it speaks.
---

## Accessibility

- **A screen reader hears the picker.** The picker is a labelled group. Every part in the grid is a button with a label that says the shape, its name where a school has one, and its stroke count; a chosen part is `aria-pressed`, and a chip's label says that pressing it takes the part away. Every kanji in the list is a button labelled with the kanji, `aria-pressed` for the one whose card is open.
- **The count is announced.** The line that says how many kanji hold all the chosen parts is a polite live region, so a change is spoken without moving focus.
- **A part that leads nowhere is disabled, not hidden.** It is a real disabled button, so it is skipped by the keyboard, announced as unavailable, and not drawn only by colour: the dimming is the tile's opacity and the browser's own disabled state.
- **The keyboard.** Every control is a native `button`, reached with Tab and pressed with Enter or Space, with a two-pixel focus ring in the text colour. There are no arrow-key shortcuts.
- **Touch targets.** Tiles, chips, the Clear and Copy buttons and the parts on a card are at least 44 pixels square, and the layout fits a phone at 390 pixels.
- **Reduced motion.** Nothing in the picker animates or moves when something is chosen, so there is nothing for `prefers-reduced-motion` to change.
- **Colour.** The picker follows the device's light or dark setting. A chosen part is filled and a dimmed one is faint, and the two are also told apart by their pressed and disabled states. The colour pairs in [Theming](reference.md#theming) have not been measured against WCAG contrast ratios.
- **Language.** The picker's controls use its selected language. The displayed character in a result and on its card is marked as Japanese. See [Languages](#languages) for the translation review status.

## Browser and runtime support

The lookup, data and names ship as ES2022 modules. The picker needs a DOM and CSS container queries. It is
played in a real Chromium at a phone's width (with touch) and a desk's, and in WebKit, Safari's engine, at a phone's width. Firefox is not in that run. The element draws in the page's own DOM, with no shadow DOM. The package declares Node 22 and later (`engines`), CI tests 22 and 24, and the packed package is installed and
imported on Linux, macOS and Windows. A Copy button needs the clipboard API, and is silent where there is none.

## Languages

English, Japanese and French, chosen by the `language` option, the host's `lang` or the page's (any `ja-*` or `fr-*` tag), and followed when the page's `lang` changes. The picker's words (`BUSHU_STRINGS`) are in all three. A radical's name is the school's in Japanese and Kanji alive's English meaning in English and in French: Kanji alive has no French, so the meanings are left as the source gives them.
The demo has a chooser of its own, English and Japanese, and takes the browser's language on a first visit; its builder and embed page also offer French. **Japanese and French: included; not yet reviewed by a native reader. Corrections welcome.** Every string is listed beside its English in [docs/strings-ja.md](../strings-ja.md) and [docs/strings-fr.md](../strings-fr.md), and there is an
[issue template](https://github.com/johnmorrisdotca/bushu/issues/new?template=fix-a-translation.md) for fixing one.
