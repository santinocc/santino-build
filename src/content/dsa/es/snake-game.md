---
title: "Juego de la serpiente"
problem: "Simula una serpiente que empieza como una celda en la esquina superior izquierda. Crece al comer la siguiente comida y el juego termina si choca con un muro o consigo misma. Devuelve la puntuación, o -1 si pierde."
pattern: simulation
order: 10
needed: "Simulación con un deque y un set: el deque guarda el orden (cola a cabeza) y el set revisa colisiones en O(1)."
time: "O(K): K es el número de movimientos y cada uno es O(1) con un deque y un set."
space: "O(K): la serpiente mide como máximo K + 1 celdas."
translationStatus: draft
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
