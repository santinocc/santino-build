---
title: "ナイトの最短経路"
problem: "n×n のチェス盤で、開始マスから目標マスまでのナイトの最少手数を返します。到達できない場合は -1 を返します。"
pattern: bfs
order: 3
needed: "4方向ではなく8方向のグリッドBFS：宝探しと同じパターンで、方向のリストだけが違います。"
time: "O(n²)：n² 個のマスをそれぞれ1回訪れ、8通りの手を試します。"
space: "O(n²)：visited とキュー。"
translationStatus: draft
---

```python
from collections import deque

def knight_moves(n, start, target):
    # ===== SETUP =====
    MOVES = [(-2, -1), (-2, 1), (2, -1), (2, 1),
             (-1, -2), (1, -2), (-1, 2), (1, 2)]   # the 8 knight jumps
    queue = deque([(start[0], start[1], 0)])       # (row, col, moves)
    visited = {start}
    # ===== END SETUP =====

    while queue:
        r, c, moves = queue.popleft()
        if (r, c) == target:                       # check when popped
            return moves
        for dr, dc in MOVES:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in visited:
                visited.add((nr, nc))
                queue.append((nr, nc, moves + 1))
    return -1                                      # target can't be reached
```
