---
title: "Sopa de letras"
problem: "Devuelve True si una palabra se puede formar caminando por celdas adyacentes (arriba, abajo, izquierda, derecha) de una cuadrícula de letras, usando cada celda como máximo una vez en un camino."
pattern: dfs
order: 8
needed: "DFS con backtracking: se toma una celda, se prueba la siguiente letra en 4 direcciones y se deshace la celda si el camino falla."
time: "O(N·M·4^L): L es la longitud de la palabra. Cada celda inicial puede ramificarse hasta en 4 direcciones por letra."
space: "O(L): la profundidad de la recursión y el conjunto del camino nunca superan la longitud de la palabra."
translationStatus: draft
---

```python
def word_exists(grid, word):
    # ===== SETUP =====
    rows, cols = len(grid), len(grid[0])
    DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    visited = set()                            # cells used by the current path
    # ===== END SETUP =====

    def dfs(r, c, i):                          # i = index of the letter to match
        if i == len(word):                     # every letter matched
            return True
        if not (0 <= r < rows and 0 <= c < cols):
            return False
        if (r, c) in visited or grid[r][c] != word[i]:
            return False

        visited.add((r, c))                    # take this cell
        for dr, dc in DIRS:
            if dfs(r + dr, c + dc, i + 1):
                return True                    # found: pass it up
        visited.remove((r, c))                 # backtrack: free the cell
        return False

    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False
```
