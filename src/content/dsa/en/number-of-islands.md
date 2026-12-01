---
title: "Number of Islands"
problem: "Count the groups of connected land cells (1) in a grid. Cells connect up, down, left and right, not diagonally."
pattern: dfs
order: 7
needed: "DFS flood fill: the outer loops discover a new island, and the DFS marks all of it as visited."
time: "O(N·M): every cell is visited once."
space: "O(N·M): the visited set, and in the worst case (one big island) the recursion goes that deep."
translationStatus: approved
---

```python
def count_islands(grid):
    # ===== SETUP =====
    rows, cols = len(grid), len(grid[0])
    DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    visited = set()
    islands = 0
    # ===== END SETUP =====

    def dfs(r, c):                             # erase one whole island
        if not (0 <= r < rows and 0 <= c < cols):
            return
        if grid[r][c] != "1" or (r, c) in visited:
            return
        visited.add((r, c))
        for dr, dc in DIRS:
            dfs(r + dr, c + dc)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1" and (r, c) not in visited:
                islands += 1                   # new island found
                dfs(r, c)                      # mark all of it as visited
    return islands
```
