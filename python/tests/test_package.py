from __future__ import annotations

import hashlib
import json
import re
from importlib import metadata
from pathlib import Path

import pytest

import bushu as b
from bushu._data import load


def test_the_index() -> None:
    assert len(b.radicals()) == 253
    assert len({kanji for r in b.radicals() for kanji in r.kanji}) == 6355
    assert all(b.strokes_of(kanji) for r in b.radicals() for kanji in r.kanji)
    assert [t.id for t in b.tags()][:2] == ["people", "body-part"]
    assert b.radical_name_count() == 228
    assert set(b.data_sources()) == {"radkfile", "kradfile", "kanjidic2", "names"}


def test_a_part_by_its_shape() -> None:
    assert b.radical_key("氵") == "汁"
    assert b.radical_key("汁") == "汁"
    assert b.radical_key("阝") == "邦"
    assert b.radical_key("阡") == "阡"
    assert b.radical_key("x") is None
    for r in b.radicals():
        assert b.radical_key(r.radical) == r.radical


def test_results_are_not_shared() -> None:
    b.radical_forms().clear()
    b.data_sources()["radkfile"]["name"] = "x"
    b.radical_groups()[0].radicals.clear()
    b.data_sources()["names"]["files"].clear()
    b.radkfile_unicode().clear()
    assert b.data_sources()["names"]["files"]
    assert b.radkfile_unicode()["汁"] == "⺡"
    assert b.radical_form("汁") == "氵"
    assert b.data_sources()["radkfile"]["name"] == "RADKFILE"
    assert b.radical_groups()[0].radicals
    assert b.__version__ == metadata.version("bushu")
    for name in b.__all__:
        assert hasattr(b, name), name


def test_an_unknown_kind_is_a_value_error() -> None:
    with pytest.raises(ValueError, match='unknown kind "plants"'):
        b.find_radicals(tag="plants")
    with pytest.raises(ValueError, match="unknown kind"):
        b.find_radicals(tag=["plant", "nothing"])


def _data_fingerprint() -> str:
    """The data itself, without the record of which files it was made from and when."""
    skip = ("notice", "source", "sources")
    data = [{k: v for k, v in load(name).items() if k not in skip} for name in ("radkfile", "strokes", "names")]
    return hashlib.sha256(json.dumps(data, ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:16]


def test_the_data_is_the_data_of_this_version() -> None:
    """Fails when the data has changed since this version was recorded, so that PyPI does not fall behind npm."""
    changelog = (Path(__file__).parents[1] / "CHANGELOG.md").read_text(encoding="utf-8")
    section = changelog.split(f"\n## {b.__version__}\n")[1].split("\n## ")[0]
    assert f"`{_data_fingerprint()}`" in section, (
        f"The data is not the data of {b.__version__}. Set a new version in python/pyproject.toml and "
        "python/src/bushu/__init__.py, add its section to python/CHANGELOG.md with the line "
        f"Data / データ: `{_data_fingerprint()}`, and after it is on main tag python-v<version>."
    )


def test_everything_the_notice_names_is_installed() -> None:
    files = {str(f): f for f in metadata.files("bushu") or []}
    (notice,) = [f for name, f in files.items() if name.endswith("licenses/NOTICE.md")]
    text = notice.read_text(encoding="utf-8")
    beside = str(notice).removesuffix("NOTICE.md")
    for link in re.findall(r"\]\(([^)]+)\)", text):
        if not link.startswith("https://"):
            assert any(name.startswith(beside + link) for name in files), link
    for path in re.findall(r"`(bushu/[^`]+)`", text):
        assert any(name.startswith(path) for name in files), path
    assert not re.findall(r"src/|dist/|scripts/|\.ts\b|demo|node ", text)
