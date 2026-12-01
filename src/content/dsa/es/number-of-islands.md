---
title: "Número de islas"
problem: "Cuenta los grupos de celdas de tierra (1) conectadas en una cuadrícula. Se conectan arriba, abajo, a la izquierda y a la derecha, no en diagonal."
pattern: dfs
order: 7
needed: "DFS de relleno (flood fill): los bucles externos descubren una isla nueva y el DFS la marca completa como visitada."
time: "O(N·M): cada celda se visita una vez."
space: "O(N·M): el conjunto visited y, en el peor caso (una isla grande), la profundidad de la recursión."
translationStatus: draft
---

```python
def count_islands(grid):
    # ===== SETUP =====
    rows, cols = len(grid), len(grid[0])
    DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    visited = set()
    islands = 0
    # ===== END SETUP =====

    def dfs(r, c):                             # erase one whole island
        if not (0 <= r < rows and 0 <= c < cols):
            return
        if grid[r][c] != "1" or (r, c) in visited:
            return
        visited.add((r, c))
        for dr, dc in DIRS:
            dfs(r + dr, c + dc)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1" and (r, c) not in visited:
                islands += 1                   # new island found
                dfs(r, c)                      # mark all of it as visited
    return islands
```
