---
title: "ダイクストラのダンジョン"
problem: "各マスに入るコスト（1桁の数字）があります。左上のマス（コストなし）から右下のマスまでの最小の合計コストを返します。"
pattern: dijkstra
order: 6
needed: "最小ヒープ（heapq）を使ったダイクストラ法：歩ごとにコストが違うので通常のBFSでは不十分です。常に最も安い経路から広げます。"
time: "O(N·M·log(N·M))：各マスが最大4件をヒープに追加し、追加・取り出しはそれぞれ log のコストです。"
space: "O(N·M)：ヒープと visited。"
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
