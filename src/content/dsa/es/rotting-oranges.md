---
title: "Naranjas podridas"
problem: "Una naranja fresca (1) se pudre un minuto después de tocar una podrida (2) arriba, abajo, a la izquierda o a la derecha. Devuelve los minutos hasta que no quede ninguna fresca, o -1 si alguna nunca se pudre."
pattern: bfs
order: 4
needed: "BFS con varios orígenes: se ponen todas las naranjas podridas en la cola en el minuto 0 y se propaga nivel por nivel."
time: "O(N·M): una pasada para encontrar los orígenes y luego cada celda se pudre como máximo una vez."
space: "O(N·M): la cola y visited pueden contener todas las celdas."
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
