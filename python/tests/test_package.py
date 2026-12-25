from __future__ import annotations

import bushu as b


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
    assert b.__version__ == "0.1.0"
    for name in b.__all__:
        assert hasattr(b, name), name
