---
title: "Snake Game"
problem: "Simulate a snake that starts as one cell at the top-left. It grows when it eats the next food, and the game ends if it hits a wall or itself. Return the score, or -1 on game over."
pattern: simulation
order: 10
needed: "Simulation with a deque and a set: the deque keeps the order (tail to head), and the set checks collisions in O(1)."
time: "O(K): K is the number of moves, and each move is O(1) with a deque and a set."
space: "O(K): the snake can be at most K + 1 cells long."
translationStatus: approved
---

```python
from collections import deque

def snake_game(rows, cols, food, moves):
    # ===== SETUP =====
    DIRS = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}
    body = deque([(0, 0)])                     # tail on the left, head on the right
    cells = {(0, 0)}                           # same cells, for fast collision checks
    food_i = 0
    score = 0
    # ===== END SETUP =====

    for move in moves:
        dr, dc = DIRS[move]
        r, c = body[-1][0] + dr, body[-1][1] + dc   # new head, from the current head

        if not (0 <= r < rows and 0 <= c < cols):
            return -1                          # hit a wall

        if food_i < len(food) and (r, c) == food[food_i]:
            food_i += 1
            score += 1                         # grow: keep the tail
        else:
            cells.remove(body.popleft())       # move: drop the tail

        if (r, c) in cells:                    # check AFTER the tail has moved
            return -1                          # hit itself

        body.append((r, c))                    # the new head goes into both
        cells.add((r, c))
    return score
```
