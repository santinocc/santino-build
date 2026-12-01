---
title: "Rotting Oranges"
problem: "A fresh orange (1) rots one minute after it touches a rotten one (2) up, down, left or right. Return the minutes until no fresh orange is left, or -1 if some can never rot."
pattern: bfs
order: 4
needed: "Multi-source BFS: put every rotten orange in the queue at minute 0, then spread level by level."
time: "O(N·M): one pass to find the sources, then each cell rots at most once."
space: "O(N·M): the queue and visited set can hold every cell."
translationStatus: approved
---

```python
from collections import deque

def minutes_to_rot(grid):
    # ===== SETUP =====
    rows, cols = len(grid), len(grid[0])
    DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    queue = deque()
    visited = set()
    fresh = 0                                  # fresh oranges still to rot

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "2":              # every rotten orange starts at minute 0
                queue.append((r, c, 0))
                visited.add((r, c))
            elif grid[r][c] == "1":
                fresh += 1
    # ===== END SETUP =====

    minutes = 0
    while queue:
        r, c, t = queue.popleft()
        minutes = t                            # last popped = latest minute
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if (0 <= nr < rows and 0 <= nc < cols
                    and grid[nr][nc] == "1" and (nr, nc) not in visited):
                visited.add((nr, nc))
                fresh -= 1
                queue.append((nr, nc, t + 1))

    return minutes if fresh == 0 else -1       # some fresh left = never rots
```
