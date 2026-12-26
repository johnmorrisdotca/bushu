"""The stroke count of every kanji in the radical index, from KANJIDIC2."""

from __future__ import annotations

from collections.abc import Iterable
from functools import cache

from ._data import load
from .radicals import fewest_strokes_first


@cache
def _counts() -> dict[str, int]:
    return {kanji: int(count) for count, held in load("strokes")["byStrokes"].items() for kanji in held}


def strokes_of(kanji: str) -> int | None:
    """How many strokes a kanji has, or None for one that is not in the index."""
    return _counts().get(kanji)


def sort_by_strokes(kanji: Iterable[str]) -> list[str]:
    return fewest_strokes_first(kanji, strokes_of)
