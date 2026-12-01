---
title: "Board Game (Fewest Rolls)"
problem: "Squares go from 1 to n. Each turn you move 1 to 6 squares, and portals (ladders and snakes) move you when you land on them. Return the fewest turns to land exactly on n, or -1."
pattern: bfs
order: 5
needed: "BFS over squares 1 to n: each turn costs the same, and portals are applied right after the roll."
time: "O(n): each square is visited once and tries 6 rolls."
space: "O(n): the visited set and the queue. The visited set also stops snake loops."
translationStatus: approved
---

```python
from collections import deque

def min_rolls(n, jumps):
    # ===== SETUP =====
    if n == 1:                                 # already on the last square
        return 0
    queue = deque([(1, 0)])                    # (square, rolls used)
    visited = {1}                              # avoids snake loops
    # ===== END SETUP =====

    while queue:
        square, rolls = queue.popleft()
        for dice in range(1, 7):
            nxt = square + dice
            if nxt > n:                        # can't pass the last square
                break
            nxt = jumps.get(nxt, nxt)          # apply ladder or snake
            if nxt == n:
                return rolls + 1
            if nxt not in visited:             # mark the square we END on
                visited.add(nxt)
                queue.append((nxt, rolls + 1))
    return -1                                  # goal can't be reached
```
