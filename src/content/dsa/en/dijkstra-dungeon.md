---
title: "Dijkstra Dungeon"
problem: "Each cell has a cost to enter (a digit). Return the cheapest total cost from the top-left cell (free) to the bottom-right cell."
pattern: dijkstra
order: 6
needed: "Dijkstra with a min-heap (heapq): steps cost different amounts, so plain BFS is not enough. Always expand the cheapest path first."
time: "O(N·M·log(N·M)): each cell pushes up to 4 entries, and each heap push or pop costs log."
space: "O(N·M): the heap and the visited set."
translationStatus: approved
---

```python
import heapq

def min_cost(grid):
    # ===== SETUP =====
    rows, cols = len(grid), len(grid[0])
    target = (rows - 1, cols - 1)
    DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    heap = [(0, 0, 0)]                         # (cost so far, row, col); start is free
    visited = set()
    # ===== END SETUP =====

    while heap:
        cost, r, c = heapq.heappop(heap)       # cheapest path first
        if (r, c) in visited:                  # stale, more expensive entry
            continue
        visited.add((r, c))                    # mark when POPPED
        if (r, c) == target:
            return cost
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in visited:
                heapq.heappush(heap, (cost + int(grid[nr][nc]), nr, nc))
    return -1
```
