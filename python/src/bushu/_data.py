"""The data written from the TypeScript source, read on first use."""

from __future__ import annotations

import json
from functools import cache
from importlib import resources
from typing import Any

#: What JavaScript's ``trim`` takes off.
SPACE = "\t\n\v\f\r \xa0\u1680" + "".join(map(chr, range(0x2000, 0x200B))) + "\u2028\u2029\u202f\u205f\u3000\ufeff"


@cache
def load(name: str) -> dict[str, Any]:
    text = resources.files("bushu").joinpath(f"data/{name}.json").read_text(encoding="utf-8")
    loaded: dict[str, Any] = json.loads(text)
    return loaded
