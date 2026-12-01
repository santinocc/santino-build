---
title: "Búsqueda del tesoro"
problem: "Una cuadrícula tiene celdas libres (.), muros (#) y un tesoro (T). Devuelve el menor número de pasos desde una celda inicial hasta el tesoro, o -1 si no se puede llegar."
pattern: bfs
order: 1
needed: "BFS con una cola: todos los pasos cuestan lo mismo, así que la primera vez que se llega al tesoro es con el menor número de pasos."
time: "O(N·M): cada celda entra una vez en la cola (visited) y revisa 4 vecinas."
space: "O(N·M): visited y la cola pueden contener todas las celdas."
translationStatus: draft
---

```python
from collections import deque

def shortest_path(grid, start):
    # ===== SETUP =====
    rows, cols = len(grid), len(grid[0])
    DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    queue = deque([(start[0], start[1], 0)])   # (row, col, steps)
    visited = {start}                          # mark a cell when it is queued
    # ===== END SETUP =====

    while queue:
        r, c, dist = queue.popleft()           # oldest first = fewest steps
        if grid[r][c] == "T":                  # treasure found
            return dist
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if (0 <= nr < rows and 0 <= nc < cols   # inside the grid
                    and grid[nr][nc] != "#"         # not a wall
                    and (nr, nc) not in visited):   # not seen yet
                visited.add((nr, nc))
                queue.append((nr, nc, dist + 1))
    return -1                                  # queue empty: unreachable
```
