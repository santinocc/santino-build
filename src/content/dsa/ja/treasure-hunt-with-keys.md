---
title: "鍵つき宝探し"
problem: "宝探しと同じグリッドですが、最初に K 個の鍵を持っており、鍵1つで壁(#)を1マス通り抜けられます。宝までの最少歩数を返します。不可能なら -1 を返します。"
pattern: bfs
order: 2
needed: "状態を増やしたBFS：visited には（行、列、残りの鍵）を入れます。同じマスでも鍵が多く残っているほうが、別の、より良い状況だからです。"
time: "O(N·M·K)：マスが N·M 個、鍵の残り数が K + 1 通りなので、状態は最大で N·M·(K + 1) 個あり、それぞれ1回だけ4方向を試します。"
space: "O(N·M·K)：visited とキューはマスだけでなく状態を保持します。"
translationStatus: draft
---

```python
from collections import deque

def shortest_path_with_keys(grid, start, keys):
    # ===== SETUP =====
    rows, cols = len(grid), len(grid[0])
    DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    queue = deque([(start[0], start[1], keys, 0)])   # (row, col, keys left, steps)
    visited = {(start[0], start[1], keys)}           # the state includes the keys left
    # ===== END SETUP =====

    while queue:
        r, c, k, dist = queue.popleft()
        if grid[r][c] == "T":
            return dist
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if not (0 <= nr < rows and 0 <= nc < cols):
                continue                             # outside the grid
            nk = k - 1 if grid[nr][nc] == "#" else k # a wall costs one key
            if nk < 0:
                continue                             # no keys left for this wall
            if (nr, nc, nk) in visited:              # same cell, same keys: already seen
                continue
            visited.add((nr, nc, nk))
            queue.append((nr, nc, nk, dist + 1))
    return -1
```
