---
title: "Mazmorra de Dijkstra"
problem: "Cada celda tiene un costo de entrada (un dígito). Devuelve el menor costo total desde la celda superior izquierda (gratis) hasta la inferior derecha."
pattern: dijkstra
order: 6
needed: "Dijkstra con un min-heap (heapq): los pasos cuestan distinto, así que el BFS simple no basta. Siempre se expande primero el camino más barato."
time: "O(N·M·log(N·M)): cada celda agrega hasta 4 entradas y cada push o pop del heap cuesta log."
space: "O(N·M): el heap y el conjunto visited."
translationStatus: draft
---

```python
import heapq

def min_cost(grid):
    # ===== SETUP =====
    rows, cols = len(grid), len(grid[0])
    target = (rows - 1, cols - 1)
    DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    heap = [(0, 0, 0)]                         # (cost so far, row, col); start is free
    visited = set()
    # ===== END SETUP =====

    while heap:
        cost, r, c = heapq.heappop(heap)       # cheapest path first
        if (r, c) in visited:                  # stale, more expensive entry
            continue
        visited.add((r, c))                    # mark when POPPED
        if (r, c) == target:
            return cost
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in visited:
                heapq.heappush(heap, (cost + int(grid[nr][nc]), nr, nc))
    return -1
```
