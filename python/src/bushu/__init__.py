"""Bushu 部首: find a kanji by the parts it is made of.

The radicals and their kanji are RADKFILE's, the stroke counts KANJIDIC2's (both of the Electronic Dictionary
Research and Development Group, CC BY-SA 4.0), and the Japanese names Kanji alive's (CC BY 4.0).
"""

from copy import deepcopy
from typing import Any

from ._data import load
from .names import RadicalNameEntry, radical_name, radical_name_count, radical_name_entry, radical_name_for_shape
from .radicals import (
    Radical,
    RadicalGroup,
    fewest_strokes_first,
    is_radical_stand_in,
    kanji_for_radicals,
    order_chosen,
    radical_form,
    radical_forms,
    radical_groups,
    radical_key,
    radical_strokes,
    radicals,
    radicals_in_kanji,
    radkfile_stroke_corrections,
    radkfile_unicode,
    usable_radicals,
    with_corrected_strokes,
)
from .strokes import sort_by_strokes, strokes_of
from .tags import RadicalTag, find_radicals, radical_tags, tags

__version__ = "0.1.0"


def data_sources() -> dict[str, Any]:
    """The files the data was made from: address, SHA-256 and date of each."""
    return deepcopy(
        {
            **load("radkfile")["sources"],
            "kanjidic2": load("strokes")["source"],
            "names": load("names")["source"],
        }
    )


__all__ = [
    "Radical",
    "RadicalGroup",
    "RadicalNameEntry",
    "RadicalTag",
    "__version__",
    "data_sources",
    "fewest_strokes_first",
    "find_radicals",
    "is_radical_stand_in",
    "kanji_for_radicals",
    "order_chosen",
    "radical_form",
    "radical_forms",
    "radical_groups",
    "radical_key",
    "radical_name",
    "radical_name_count",
    "radical_name_entry",
    "radical_name_for_shape",
    "radical_strokes",
    "radical_tags",
    "radicals",
    "radicals_in_kanji",
    "radkfile_stroke_corrections",
    "radkfile_unicode",
    "sort_by_strokes",
    "strokes_of",
    "tags",
    "usable_radicals",
    "with_corrected_strokes",
]
