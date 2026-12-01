---
title: "Treasure Hunt with Keys"
problem: "Same grid as Treasure Hunt, but you start with K keys, and each key lets you walk through one wall (#). Return the fewest steps to the treasure, or -1."
pattern: bfs
order: 2
needed: "BFS with extra state: the visited set stores (row, col, keys left), because reaching a cell with more keys is a different, better situation."
time: "O(N·M·K): there are N·M cells and K + 1 key counts, so up to N·M·(K + 1) states, each tried once with 4 neighbors."
space: "O(N·M·K): the visited set and the queue hold states, not just cells."
translationStatus: approved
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
