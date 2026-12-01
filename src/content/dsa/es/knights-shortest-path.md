---
title: "Camino más corto del caballo"
problem: "En un tablero de ajedrez n×n, devuelve el menor número de movimientos de caballo desde una casilla inicial hasta una casilla objetivo, o -1 si no se puede llegar."
pattern: bfs
order: 3
needed: "BFS en una cuadrícula con 8 movimientos en vez de 4: el mismo patrón que Búsqueda del tesoro, con otra lista de direcciones."
time: "O(n²): cada una de las n² casillas se visita una vez y prueba 8 movimientos."
space: "O(n²): el conjunto visited y la cola."
translationStatus: draft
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
