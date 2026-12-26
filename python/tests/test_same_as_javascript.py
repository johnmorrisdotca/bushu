"""Every case written from the TypeScript version must be answered exactly the same here.

Write the cases first, from the repository root: node python/scripts/generate-cases.ts
"""

from __future__ import annotations

import gzip
import json
from collections.abc import Callable
from dataclasses import fields, is_dataclass
from pathlib import Path
from typing import Any

import pytest

import bushu as b

CASES = Path(__file__).parent / "cases"

if not CASES.is_dir():
    pytest.skip("no cases: run node python/scripts/generate-cases.ts from the repository root", allow_module_level=True)


def shape(value: Any) -> Any:
    """A result as the JavaScript package writes it as JSON."""
    if is_dataclass(value) and not isinstance(value, type):
        return {f.name: shape(getattr(value, f.name)) for f in fields(value)}
    if isinstance(value, set):
        return sorted(value, key=lambda text: text.encode("utf-16-be"))  # as JavaScript sorts
    if isinstance(value, (list, tuple)):
        return [shape(v) for v in value]
    return value


def index(given: list[dict[str, Any]] | None) -> list[b.Radical] | None:
    return None if given is None else [b.Radical(**one) for one in given]


def with_index(function: Callable[..., Any]) -> Callable[..., Any]:
    return lambda first, given: function(first, index(given))


RUN: dict[str, Callable[..., Any]] = {
    "kanji_for_radicals": with_index(b.kanji_for_radicals),
    "usable_radicals": with_index(b.usable_radicals),
    "order_chosen": with_index(b.order_chosen),
    "radical_groups": lambda given: b.radical_groups(index(given)),
    "radicals_in_kanji": with_index(b.radicals_in_kanji),
    "sort_by_strokes": b.sort_by_strokes,
    "fewest_strokes_first": lambda listed, counts: b.fewest_strokes_first(listed, counts.get),
    "strokes_of": b.strokes_of,
    "radical_form": b.radical_form,
    "is_radical_stand_in": b.is_radical_stand_in,
    "radical_strokes": b.radical_strokes,
    "with_corrected_strokes": lambda given: b.with_corrected_strokes(index(given)),
    "radical_name": b.radical_name,
    "radical_name_entry": b.radical_name_entry,
    "radical_name_for_shape": b.radical_name_for_shape,
    "radical_tags": b.radical_tags,
    "find_radicals": lambda text, tag: b.find_radicals(text, tag=tag),
}


def test_every_function_has_cases() -> None:
    assert sorted(RUN) == sorted(path.name.removesuffix(".jsonl.gz") for path in CASES.glob("*.jsonl.gz"))


@pytest.mark.parametrize("name", RUN)
def test_same(name: str) -> None:
    with gzip.open(CASES / f"{name}.jsonl.gz", "rt", encoding="utf-8") as lines:
        cases = [json.loads(line) for line in lines.read().split("\n") if line]
    assert len({json.dumps(case["a"], sort_keys=True) for case in cases}) >= 1000
    wrong = []
    for case in cases:
        got = shape(RUN[name](*case["a"]))
        if got != case["r"]:
            wrong.append((case["a"], case["r"], got))
    assert not wrong, f"{len(wrong)} of {len(cases)} differ, first: {wrong[0]}"
