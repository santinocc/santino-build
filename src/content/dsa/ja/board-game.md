---
title: "ボードゲーム（最少ロール数）"
problem: "マスは 1 から n まであります。1ターンに1〜6マス進み、ワープ（はしごや蛇）のマスに止まるとその行き先へ移動します。ちょうど n に止まるまでの最少ターン数を返します。不可能なら -1 を返します。"
pattern: bfs
order: 5
needed: "マス 1〜n に対するBFS：どのターンも同じコストで、ワープはサイコロの直後に適用します。"
time: "O(n)：各マスは1回だけ訪れ、6通りの出目を試します。"
space: "O(n)：visited とキュー。visited は蛇による無限ループも防ぎます。"
translationStatus: draft
---

```python
from collections import deque

def min_rolls(n, jumps):
    # ===== SETUP =====
    if n == 1:                                 # already on the last square
        return 0
    queue = deque([(1, 0)])                    # (square, rolls used)
    visited = {1}                              # avoids snake loops
    # ===== END SETUP =====

    while queue:
        square, rolls = queue.popleft()
        for dice in range(1, 7):
            nxt = square + dice
            if nxt > n:                        # can't pass the last square
                break
            nxt = jumps.get(nxt, nxt)          # apply ladder or snake
            if nxt == n:
                return rolls + 1
            if nxt not in visited:             # mark the square we END on
                visited.add(nxt)
                queue.append((nxt, rolls + 1))
    return -1                                  # goal can't be reached
```
