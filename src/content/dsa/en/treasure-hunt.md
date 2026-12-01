---
title: "Treasure Hunt"
problem: "A grid has open cells (.), walls (#) and one treasure (T). Return the fewest steps from a start cell to the treasure, or -1 if it can't be reached."
pattern: bfs
order: 1
needed: "BFS with a queue: every step costs the same, so the first time the treasure is reached is the fewest steps."
time: "O(N·M): each cell enters the queue once (visited set) and checks 4 neighbors."
space: "O(N·M): the visited set and the queue can hold every cell."
translationStatus: approved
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
