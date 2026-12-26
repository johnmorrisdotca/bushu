"""Radicals (the parts of kanji, from RADKFILE) and the kanji that hold them."""

from __future__ import annotations

from collections.abc import Callable, Iterable, Sequence
from dataclasses import dataclass
from functools import cache, lru_cache

from ._data import load


@dataclass(frozen=True)
class Radical:
    """A radical, or a common element of kanji, as RADKFILE lists it."""

    #: RADKFILE's key: a few shapes with no character of their own are keyed by a kanji that holds them (汁 for 氵).
    radical: str
    strokes: int
    #: Every kanji that holds it.
    kanji: str


@dataclass(frozen=True)
class RadicalGroup:
    strokes: int
    radicals: list[str]


@cache
def radicals() -> tuple[Radical, ...]:
    """The 253 radicals of RADKFILE, fewest strokes first, as the file lists them."""
    return tuple(Radical(r["radical"], r["strokes"], r["kanji"]) for r in load("radkfile")["radicals"])


@cache
def _forms() -> dict[str, str]:
    forms: dict[str, str] = load("forms")["forms"]
    return forms


def radical_forms() -> dict[str, str]:
    """RADKFILE's stand-in keys and the shape each one means."""
    return dict(_forms())


def radkfile_unicode() -> dict[str, str]:
    """RADKFILE's stand-in keys and the character EDRDG means by each (⺡ for 汁, from the CJK Radicals Supplement)."""
    shapes: dict[str, str] = load("radkfile")["unicode"]
    return dict(shapes)


def radkfile_stroke_corrections() -> dict[str, int]:
    """The stroke counts RADKFILE has wrong, put right."""
    return dict(load("forms")["strokeCorrections"])


def is_radical_stand_in(key: str) -> bool:
    return key in _forms()


def radical_form(key: str) -> str:
    """The shape people see for a RADKFILE key: 氵 for 汁, and the key itself otherwise."""
    return _forms().get(key, key)


def radical_strokes(key: str, radkfile_strokes: int) -> int:
    corrections: dict[str, int] = load("forms")["strokeCorrections"]
    return corrections.get(key, radkfile_strokes)


def with_corrected_strokes(entries: Iterable[Radical] | None = None) -> list[Radical]:
    chosen = radicals() if entries is None else entries
    return [Radical(r.radical, radical_strokes(r.radical, r.strokes), r.kanji) for r in chosen]


def radical_key(part: str, entries: Sequence[Radical] | None = None) -> str | None:
    """The RADKFILE key for a part given as a key or as the shape people see (氵), or None.

    A key wins over another key's shape. 阝 is おおざと (as in 邦); for こざとへん (as in 阡), give 阡.
    """
    known = dict.fromkeys(r.radical for r in (radicals() if entries is None else entries))
    if part in known:
        return part
    return next((key for key in known if radical_form(key) == part and radical_form(key) not in known), None)


def radical_groups(entries: Sequence[Radical] | None = None) -> list[RadicalGroup]:
    """The radicals grouped by stroke count, for a grid."""
    groups: dict[int, list[str]] = {}
    for entry in radicals() if entries is None else entries:
        groups.setdefault(entry.strokes, []).append(entry.radical)
    return [RadicalGroup(strokes, keys) for strokes, keys in sorted(groups.items())]


@lru_cache(maxsize=512)
def _as_set(kanji: str) -> frozenset[str]:
    return frozenset(kanji)


def kanji_for_radicals(chosen: Sequence[str], entries: Sequence[Radical] | None = None) -> list[str]:
    """The kanji that hold every chosen radical, given by their RADKFILE keys."""
    if not chosen:
        return []
    wanted = set(chosen)
    held = [entry.kanji for entry in (radicals() if entries is None else entries) if entry.radical in wanted]
    if len(held) != len(wanted):
        return []
    rest = [_as_set(kanji) for kanji in held[1:]]
    return [kanji for kanji in dict.fromkeys(held[0]) if all(kanji in other for other in rest)]


def usable_radicals(chosen: Sequence[str], entries: Sequence[Radical] | None = None) -> set[str]:
    """The radicals that can still narrow the choice; the chosen ones are always among them."""
    every = radicals() if entries is None else entries
    if not chosen:
        return {entry.radical for entry in every}
    matches = set(kanji_for_radicals(chosen, every))
    usable = set(chosen)
    if matches:
        usable.update(entry.radical for entry in every if not matches.isdisjoint(entry.kanji))
    return usable


def order_chosen(chosen: Sequence[str], entries: Sequence[Radical] | None = None) -> list[str]:
    """The chosen radicals in the grid's order, leaving out any the data does not have."""
    keys = [key for group in radical_groups(entries) for key in group.radicals]
    order = {key: index for index, key in enumerate(keys)}
    return sorted((key for key in chosen if key in order), key=order.__getitem__)


def radicals_in_kanji(kanji: str, entries: Sequence[Radical] | None = None) -> list[Radical]:
    """The radicals one kanji is made of, fewest strokes first."""
    if len(kanji) != 1 or "\ud800" <= kanji <= "\udfff":
        return []
    held = [entry for entry in (radicals() if entries is None else entries) if kanji in entry.kanji]
    return sorted(held, key=lambda entry: (entry.strokes, ord(entry.radical[0])))


def fewest_strokes_first(kanji: Iterable[str], count_of: Callable[[str], int | None]) -> list[str]:
    """Kanji sorted by a stroke count you supply; those without one come last."""

    def strokes(one: str) -> int:
        count = count_of(one)
        return 2**53 - 1 if count is None else count

    return sorted(kanji, key=strokes)
