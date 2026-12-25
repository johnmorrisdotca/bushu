"""Kinds of radical (water, plants, parts of the body), and a search over names, meanings and kinds."""

from __future__ import annotations

import re
import unicodedata
from collections.abc import Sequence
from dataclasses import dataclass
from functools import cache

from ._data import SPACE, load
from .names import radical_name_entry
from .radicals import radical_form


@dataclass(frozen=True)
class RadicalTag:
    id: str
    en: str
    ja: str
    reading: str
    parent: str | None
    #: More words the search accepts for it.
    search_en: tuple[str, ...]
    search_ja: tuple[str, ...]


@cache
def tags() -> tuple[RadicalTag, ...]:
    """Every kind of radical."""
    return tuple(
        RadicalTag(
            t["id"],
            t["en"],
            t["ja"],
            t["reading"],
            t.get("parent"),
            tuple(t["search"]["en"]),
            tuple(t["search"]["ja"]),
        )
        for t in load("tags")["tags"]
    )


@cache
def _by_key() -> dict[str, tuple[str, ...]]:
    parents = {tag.id: tag.parent for tag in tags() if tag.parent is not None}
    by_key: dict[str, tuple[str, ...]] = {}
    for row in load("tags")["rows"]:
        key, *ids = row.split(" ")
        every: set[str] = set()
        for one in ids:
            current: str | None = one
            while current is not None:
                every.add(current)
                current = parents.get(current)
        by_key[key] = tuple(sorted(every))
    return by_key


@cache
def _between_words() -> re.Pattern[str]:
    inside = "".join(
        f"{re.escape(chr(first))}-{re.escape(chr(last))}" if last > first else re.escape(chr(first))
        for first, last in load("forms")["letters"]
    )
    return re.compile(f"[^{inside}]+")


_KANA = {code: code - 0x60 for code in range(ord("ァ"), ord("ヶ") + 1)}
_FILLER = frozenset({"a", "and", "in", "of", "s", "the", "to"})
_HIRAGANA_WORD = re.compile("[ぁ-ゖー]{2,}")


def _fold(text: str) -> str:
    folded = unicodedata.normalize("NFKC", text).lower().translate(_KANA)
    return " ".join(word for word in _between_words().split(folded) if word)


@cache
def _terms() -> dict[str, frozenset[str]]:
    return {
        tag.id: frozenset(map(_fold, (tag.id, tag.en, tag.ja, tag.reading, *tag.search_en, *tag.search_ja)))
        for tag in tags()
    }


def radical_tags(key: str) -> tuple[str, ...]:
    """The kinds of one radical, by its RADKFILE key."""
    return _by_key().get(key, ())


def find_radicals(text: str = "", *, tag: str | Sequence[str] | None = None) -> list[str]:
    """RADKFILE keys matching a shape, a name, its romaji, an English meaning or a kind, the closest first.

    With ``tag``, only radicals of that kind, or of any of those kinds.
    """
    asked = [tag] if isinstance(tag, str) else list(tag or ())
    known = [one.id for one in tags()]
    for one in asked:
        if one not in known:
            raise ValueError(f'bushu: unknown kind "{one}"; the kinds are {", ".join(known)}')
    raw = text.strip(SPACE)
    query = _fold(raw)
    words = "" if query in _FILLER else f" {query} "
    named = {key for key, terms in _terms().items() if query in terms}

    def rank(key: str, kinds: tuple[str, ...]) -> int | None:
        if not raw or raw in (key, radical_form(key)):
            return 0
        if not query:
            return None
        entry = radical_name_entry(key)
        if entry is not None:
            meaning = _fold(entry.meaning)
            if query in (entry.name, entry.romaji, meaning):
                return 1
            if words and words in f" {meaning} ":
                return 2
            if _HIRAGANA_WORD.fullmatch(query) and entry.name.startswith(query):
                return 2
        return 3 if named.intersection(kinds) else None

    found: list[tuple[int, str]] = []
    for key, kinds in _by_key().items():
        if asked and not any(one in kinds for one in asked):
            continue
        score = rank(key, kinds)
        if score is not None:
            found.append((score, key))
    return [key for _, key in sorted(found, key=lambda one: one[0])]
