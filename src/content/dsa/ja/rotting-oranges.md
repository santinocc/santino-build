---
title: "腐るオレンジ"
problem: "新鮮なオレンジ(1)は、上下左右に腐ったオレンジ(2)があると1分後に腐ります。新鮮なオレンジがなくなるまでの分数を返します。腐らないものが残る場合は -1 を返します。"
pattern: bfs
order: 4
needed: "マルチソースBFS：腐ったオレンジをすべて0分としてキューに入れ、レベルごとに広げます。"
time: "O(N·M)：最初に起点を探す走査が1回、その後は各マスが最大1回だけ腐ります。"
space: "O(N·M)：キューと visited は最大で全マスを保持します。"
translationStatus: draft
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
