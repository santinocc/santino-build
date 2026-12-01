---
title: "ワードサーチ"
problem: "文字のグリッドで、隣り合うマス（上下左右）をたどって単語を作れるなら True を返します。1つの経路で同じマスは1回までです。"
pattern: dfs
order: 8
needed: "バックトラッキング付きDFS：マスを使い、次の文字を4方向に試し、失敗したらそのマスを元に戻します。"
time: "O(N·M·4^L)：L は単語の長さ。各開始マスから、文字ごとに最大4方向に分岐します。"
space: "O(L)：再帰の深さと経路の集合は単語の長さを超えません。"
translationStatus: draft
---

```python
def word_exists(grid, word):
    # ===== SETUP =====
    rows, cols = len(grid), len(grid[0])
    DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    visited = set()                            # cells used by the current path
    # ===== END SETUP =====

    def dfs(r, c, i):                          # i = index of the letter to match
        if i == len(word):                     # every letter matched
            return True
        if not (0 <= r < rows and 0 <= c < cols):
            return False
        if (r, c) in visited or grid[r][c] != word[i]:
            return False

        visited.add((r, c))                    # take this cell
        for dr, dc in DIRS:
            if dfs(r + dr, c + dc, i + 1):
                return True                    # found: pass it up
        visited.remove((r, c))                 # backtrack: free the cell
        return False

    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False
```
