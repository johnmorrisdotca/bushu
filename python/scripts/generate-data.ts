// Writes the data the Python package reads, from the TypeScript source, and copies the licence notes beside it.
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { RADICAL_NAMES } from "../../src/data/names.data.ts";
import { RADICAL_TAG_ROWS } from "../../src/data/radical-tags.data.ts";
import { RADKFILE } from "../../src/data/radkfile.data.ts";
import { KANJI_STROKES } from "../../src/data/strokes.data.ts";
import { RADICAL_FORMS, RADKFILE_STROKE_CORRECTIONS } from "../../src/forms.ts";
import { TAGS } from "../../src/tag-vocabulary.ts";

const root = new URL("../../", import.meta.url);
const out = new URL("../src/bushu/data/", import.meta.url);
mkdirSync(out, { recursive: true });

/** The code points a JavaScript class matches, as [first, last] pairs. */
function ranges(pattern: RegExp): [number, number][] {
  const found: [number, number][] = [];
  for (let code = 0; code <= 0x10ffff; code++) {
    if (!pattern.test(String.fromCodePoint(code))) continue;
    const last = found.at(-1);
    if (last && last[1] === code - 1) last[1] = code;
    else found.push([code, code]);
  }
  return found;
}

const write = (name: string, value: unknown) => writeFileSync(new URL(name, out), JSON.stringify(value));
// JSON has no comments, so each data file made from other people's work says whose it is in a field.
const edrdg = (files: string) =>
  `Made from ${files}, the property of the Electronic Dictionary Research and Development Group (https://www.edrdg.org/), ` +
  "used under CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/) and the Group's conditions " +
  "(https://www.edrdg.org/edrdg/licence.html). This file is under the same licence. See NOTICE.md.";
write("radkfile.json", { notice: edrdg("RADKFILE and KRADFILE"), ...RADKFILE });
write("strokes.json", { notice: edrdg("KANJIDIC2"), ...KANJI_STROKES });
write("names.json", {
  notice:
    "Made from the radicals table of Kanji alive (https://kanjialive.com), by Harumi Hibino Lory and Arno Bosse, " +
    "used under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) and changed: see NOTICE.md.",
  ...RADICAL_NAMES,
});
write("tags.json", { rows: RADICAL_TAG_ROWS, tags: TAGS });
write("forms.json", {
  forms: RADICAL_FORMS,
  strokeCorrections: RADKFILE_STROKE_CORRECTIONS,
  letters: ranges(/[\p{L}\p{N}]/u),
});
for (const file of ["LICENSE", "NOTICE.md"]) copyFileSync(new URL(file, root), new URL(`../${file}`, import.meta.url));
console.log("bushu data written");
