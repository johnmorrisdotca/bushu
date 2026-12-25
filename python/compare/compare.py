"""Bushu against jamdict's radical index, on the same choices of parts.

pip install bushu jamdict jamdict-data
"""

from __future__ import annotations

import random
import time

from jamdict import Jamdict

import bushu

ours = bushu.radicals()
theirs = Jamdict()
index = theirs.radk

kanji_here = {kanji for r in ours for kanji in r.kanji}
kanji_there = set().union(*index.values())
print("kanji", len(kanji_here), len(kanji_there), "radicals", len(ours), len(index))


# The two name some shapes differently, so each radical of Bushu is paired with the jamdict one that holds most
# of the same kanji.
def overlap(kanji: str, name: str) -> float:
    a, b = set(kanji), set(index[name]) & kanji_here
    return len(a & b) / len(a | b)


pair = {r.radical: max(index, key=lambda name, r=r: overlap(r.kanji, name)) for r in ours}
print("radicals paired one to one", len(set(pair.values())))
parts = [(sum(k in held for held in index.values()), len(bushu.radicals_in_kanji(k))) for k in kanji_here]
print(
    "kanji with a different number of parts",
    sum(a != b for b, a in parts),
    "; jamdict fewer",
    sum(b < a for b, a in parts),
    "; more",
    sum(b > a for b, a in parts),
)

draw = random.Random(1)
every = sorted(kanji_here)
choices = []
# jamdict has no part for 𠂉 (keyed 乞), so no search uses it.
while len(choices) < 5000:
    held = [r for r in bushu.radicals_in_kanji(draw.choice(every)) if r.radical != "乞"]
    if len(held) > 1:
        keys = [r.radical for r in draw.sample(held, 2)]
        choices.append((keys, [pair[key] for key in keys]))


def here(keys: list[str]) -> set[str]:
    return set(bushu.kanji_for_radicals(keys))


def there(names: list[str]) -> set[str]:
    return set.intersection(*(set(index[name]) for name in names))


same = sum(here(k) == there(n) for k, n in choices)
same_shared = sum(here(k) == there(n) & kanji_here for k, n in choices)
within = sum(here(k) & kanji_there <= there(n) for k, n in choices)
print(
    "same answer for the kanji both have",
    same_shared,
    "; same answer",
    same,
    "; all of Bushu's in jamdict's",
    within,
    "of",
    len(choices),
)
print("average answers", sum(len(here(k)) for k, _ in choices) / 5000, sum(len(there(n)) for _, n in choices) / 5000)
for name, search, pick in [("bushu", here, 0), ("jamdict", there, 1)]:
    best = 0.0
    for _ in range(3):
        start = time.perf_counter()
        for choice in choices[:1000]:
            search(choice[pick])
        best = max(best, 1000 / (time.perf_counter() - start))
    print("searches a second", name, round(best))
