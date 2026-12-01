---
title: "宝探し"
problem: "グリッドには空きマス(.)、壁(#)、宝(T)が1つあります。開始マスから宝までの最少歩数を返します。到達できない場合は -1 を返します。"
pattern: bfs
order: 1
needed: "キューを使ったBFS：どの1歩も同じコストなので、宝に最初に到達した時点が最少歩数です。"
time: "O(N·M)：各マスはキューに1回だけ入り（visited）、4方向を確認します。"
space: "O(N·M)：visited とキューは最大で全マスを保持します。"
translationStatus: draft
---

```python
from collections import deque

def shortest_path(grid, start):
    # ===== SETUP =====
    rows, cols = len(grid), len(grid[0])
    DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    queue = deque([(start[0], start[1], 0)])   # (row, col, steps)
    visited = {start}                          # mark a cell when it is queued
    # ===== END SETUP =====

    while queue:
        r, c, dist = queue.popleft()           # oldest first = fewest steps
        if grid[r][c] == "T":                  # treasure found
            return dist
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if (0 <= nr < rows and 0 <= nc < cols   # inside the grid
                    and grid[nr][nc] != "#"         # not a wall
                    and (nr, nc) not in visited):   # not seen yet
                visited.add((nr, nc))
                queue.append((nr, nc, dist + 1))
    return -1                                  # queue empty: unreachable
```
