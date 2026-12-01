---
title: "Juego de mesa (menos tiradas)"
problem: "Las casillas van de 1 a n. En cada turno avanzas de 1 a 6 casillas, y los portales (escaleras y serpientes) te mueven al caer en ellos. Devuelve el menor número de turnos para caer exactamente en n, o -1."
pattern: bfs
order: 5
needed: "BFS sobre las casillas 1 a n: cada turno cuesta lo mismo y los portales se aplican justo después de la tirada."
time: "O(n): cada casilla se visita una vez y prueba 6 tiradas."
space: "O(n): visited y la cola. Visited también evita los bucles de las serpientes."
translationStatus: draft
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
