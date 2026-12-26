# Notice: the data's licences

The code of this package is under the MIT licence (see [LICENSE](LICENSE)). The data in `bushu/data/` is other people's work, under their licences, which travel with it. The texts of the licences are in [LICENSES/](LICENSES), beside this file in the package's `.dist-info` folder.

| Files | Made from | Terms |
| --- | --- | --- |
| `bushu/data/radkfile.json` | RADKFILE and KRADFILE, of the Electronic Dictionary Research and Development Group (EDRDG) | CC BY-SA 4.0 and the Group's conditions |
| `bushu/data/strokes.json` | KANJIDIC2, of the same Group | CC BY-SA 4.0 and the Group's conditions |
| `bushu/data/names.json` | the radicals table of Kanji alive | CC BY 4.0 |
| `bushu/data/forms.json`, `bushu/data/tags.json` | this package | MIT |

The shapes table (which turns a RADKFILE key such as 汁 into the shape people see, 氵), the stroke correction for 舛 and the kinds of radical are the package's own work and MIT. They are checked against EDRDG's data, not made from it.

`bushu.data_sources()` gives the address, SHA-256 and date of every file the data was made from.

## The EDRDG files: RADKFILE, KRADFILE and KANJIDIC2

The radicals, the kanji that hold them and the stroke counts are the property of the Electronic Dictionary Research and
Development Group (https://www.edrdg.org/). They are used under the Creative Commons Attribution-ShareAlike 4.0 licence
(https://creativecommons.org/licenses/by-sa/4.0/) and the Group's conditions: https://www.edrdg.org/edrdg/licence.html (read 2026-10-01).
RADKFILE and KRADFILE are by Michael Raine, James Breen and the Group (https://www.edrdg.org/krad/kradinf.html); KANJIDIC2 is described at
https://www.edrdg.org/wiki/KANJIDIC_Project.html. The data in this package is derived from them and is shared under the same
licence. Copyright in the files remains the Group's, and nobody who uses this data may claim it.

What the Group's conditions ask, and where this package does it:

- **Acknowledge the source** in the documentation and the site of whatever uses the files: this file, the README's licence section and the notice at the head of each data file do. A page that shows a kanji or a radical from this data should say so in a line of its own, such as:
  *Radicals and kanji from RADKFILE and KANJIDIC2, the property of the Electronic Dictionary Research and Development Group, used under the Group's licence (https://www.edrdg.org/edrdg/licence.html).*
- **Provide copies of the documentation and licence files** (the licence, section 3, for software packages): shipped in the package, unchanged, in [LICENSES/EDRDG/](LICENSES/EDRDG): `licence.html` (https://www.edrdg.org/edrdg/licence.html), `kradinf.html` (RADKFILE and KRADFILE, https://www.edrdg.org/krad/kradinf.html) and `kanjidic_doc.html` (KANJIDIC2, https://www.edrdg.org/wiki/KANJIDIC_Project.html), with [LICENSES/CC-BY-SA-4.0.txt](LICENSES/CC-BY-SA-4.0.txt).
- **Share alike**: the data files are CC BY-SA 4.0. Code that merely imports them is not changed by that and stays under its own licence.
- **Keep it current.** The Group asks that a package using its files has a procedure for updating them at least once a month, and a program built on it should take the newest release of this package. A workflow in the repository (https://github.com/johnmorrisdotca/bushu/blob/main/.github/workflows/radkfile-refresh.yml) fetches the three files on the 1st of every month. When their data has changed, it is landed by hand and released, and this package's tests fail until its version records the new data.

## Kanji alive: the school names of the radicals

`bushu/data/names.json` is derived from the radicals table of Kanji alive, by Harumi Hibino Lory and Arno Bosse of the University of Chicago
(https://kanjialive.com), read from one commit of https://github.com/kanjialive/kanji-data-media (`e1e24d39fc43e839948a8c7e99743b0994dedad5`,
2026-09-04). It is used under the Creative Commons Attribution 4.0 International licence (https://creativecommons.org/licenses/by/4.0/;
the repository's README and LICENSE.md, read 2026-10-01): *This work by Kanji alive is licensed under a Creative Commons Attribution 4.0
International License.* The data here is changed from the original (the rows are matched to RADKFILE's radicals and trimmed to a name, its
romaji, an English meaning, a position and a Kangxi number), and carries the same licence.

The key 母 uses the name なかれ (`nakare`) and the “mother” gloss from Kanji alive's ⽏ row. The
[Unicode CJK Radicals Supplement](https://www.unicode.org/charts/PDF/U2E80.pdf) identifies ⺟ (母) as a variant of Kangxi radical 80.
[Jim Breen's radical names table](https://www.edrdg.org/~jwb/radicalnames.html) also lists なかれ for 母.

The licence's text is in [LICENSES/CC-BY-4.0.txt](LICENSES/CC-BY-4.0.txt).

The Kanji alive repository also holds fonts, audio, animations and pictures, under other terms (its README says which). None of them is used here.

## What is not here

No dictionary course's names, mnemonics, hints, identifiers or levels for radicals or kanji, and nothing from any service that asks for a licence to
copy them. The Japanese names are the ones a school teaches, from the source above, and the English meanings are Kanji alive's.
