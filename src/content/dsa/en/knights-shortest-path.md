---
title: "Knight's Shortest Path"
problem: "On an n×n chessboard, return the fewest knight moves from a start square to a target square, or -1 if the target can't be reached."
pattern: bfs
order: 3
needed: "BFS on a grid with 8 moves instead of 4: the same pattern as Treasure Hunt, with a different list of directions."
time: "O(n²): each of the n² squares is visited once and tries 8 moves."
space: "O(n²): the visited set and the queue."
translationStatus: approved
---

```python
from collections import deque

def knight_moves(n, start, target):
    # ===== SETUP =====
    MOVES = [(-2, -1), (-2, 1), (2, -1), (2, 1),
             (-1, -2), (1, -2), (-1, 2), (1, 2)]   # the 8 knight jumps
    queue = deque([(start[0], start[1], 0)])       # (row, col, moves)
    visited = {start}
    # ===== END SETUP =====

    while queue:
        r, c, moves = queue.popleft()
        if (r, c) == target:                       # check when popped
            return moves
        for dr, dc in MOVES:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in visited:
                visited.add((nr, nc))
                queue.append((nr, nc, moves + 1))
    return -1                                      # target can't be reached
```
