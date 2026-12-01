---
title: "Búsqueda del tesoro con llaves"
problem: "La misma cuadrícula que Búsqueda del tesoro, pero empiezas con K llaves y cada llave te deja atravesar un muro (#). Devuelve el menor número de pasos hasta el tesoro, o -1."
pattern: bfs
order: 2
needed: "BFS con estado extra: visited guarda (fila, columna, llaves restantes), porque llegar a una celda con más llaves es una situación distinta y mejor."
time: "O(N·M·K): hay N·M celdas y K + 1 cantidades de llaves, es decir, hasta N·M·(K + 1) estados, cada uno probado una vez con 4 vecinas."
space: "O(N·M·K): visited y la cola guardan estados, no solo celdas."
translationStatus: draft
---

```python
from collections import deque

def shortest_path_with_keys(grid, start, keys):
    # ===== SETUP =====
    rows, cols = len(grid), len(grid[0])
    DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    queue = deque([(start[0], start[1], keys, 0)])   # (row, col, keys left, steps)
    visited = {(start[0], start[1], keys)}           # the state includes the keys left
    # ===== END SETUP =====

    while queue:
        r, c, k, dist = queue.popleft()
        if grid[r][c] == "T":
            return dist
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if not (0 <= nr < rows and 0 <= nc < cols):
                continue                             # outside the grid
            nk = k - 1 if grid[nr][nc] == "#" else k # a wall costs one key
            if nk < 0:
                continue                             # no keys left for this wall
            if (nr, nc, nk) in visited:              # same cell, same keys: already seen
                continue
            visited.add((nr, nc, nk))
            queue.append((nr, nc, nk, dist + 1))
    return -1
```
