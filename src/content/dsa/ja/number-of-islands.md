---
title: "島の数"
problem: "グリッド内の、つながった陸地(1)のグループの数を数えます。つながりは上下左右で、斜めは含みません。"
pattern: dfs
order: 7
needed: "DFSによる塗りつぶし：外側のループで新しい島を見つけ、DFSでその島全体を訪問済みにします。"
time: "O(N·M)：すべてのマスを1回ずつ訪れます。"
space: "O(N·M)：visited と、最悪の場合（大きな島が1つ）の再帰の深さ。"
translationStatus: draft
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
