"""The Japanese school names of the radicals (さんずい, にんべん, くさかんむり), from Kanji alive."""

from __future__ import annotations

from dataclasses import dataclass
from functools import cache

from ._data import load
from .radicals import radical_form


@dataclass(frozen=True)
class RadicalNameEntry:
    name: str
    romaji: str
    meaning: str
    #: Where the radical sits in a kanji, or None.
    position: str | None
    #: The number among the 214 Kangxi radicals, or None.
    kangxi: int | None


@cache
def _names() -> dict[str, RadicalNameEntry]:
    return {
        key: RadicalNameEntry(n["name"], n["romaji"], n["meaning"], n["position"], n["kangxi"])
        for key, n in load("names")["names"].items()
    }


@cache
def _by_shape() -> dict[str, RadicalNameEntry]:
    by_shape: dict[str, RadicalNameEntry] = {}
    for key, entry in _names().items():
        by_shape.setdefault(radical_form(key), entry)
    for key, entry in _names().items():
        by_shape.setdefault(key, entry)
    return by_shape


def radical_name_entry(key: str) -> RadicalNameEntry | None:
    """The name, romaji, meaning, position and Kangxi number of a RADKFILE key, or None."""
    return _names().get(key)


def radical_name(key: str) -> str | None:
    entry = radical_name_entry(key)
    return None if entry is None else entry.name


def radical_name_for_shape(shape: str) -> str | None:
    """The name of a radical given as the shape people see (氵)."""
    entry = _by_shape().get(shape)
    return None if entry is None else entry.name


def radical_name_count() -> int:
    return len(_names())
