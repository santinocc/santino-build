---
title: "Word Search"
problem: "Return True if a word can be spelled by walking through adjacent cells (up, down, left, right) of a letter grid, using each cell at most once in one path."
pattern: dfs
order: 8
needed: "DFS with backtracking: take a cell, try the next letter in 4 directions, and undo the cell if the path fails."
time: "O(N·M·4^L): L is the word length. Each start cell can branch up to 4 ways for each letter."
space: "O(L): the recursion depth and the path set never go past the word length."
translationStatus: approved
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
