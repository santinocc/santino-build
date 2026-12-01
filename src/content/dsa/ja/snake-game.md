---
title: "スネークゲーム"
problem: "左上の1マスから始まるヘビをシミュレートします。次のエサを食べると成長し、壁や自分の体にぶつかるとゲームオーバーです。スコアを返します。ゲームオーバーなら -1 を返します。"
pattern: simulation
order: 10
needed: "dequeとsetによるシミュレーション：dequeで順序（尾から頭）を保ち、setで衝突をO(1)で確認します。"
time: "O(K)：K は手数で、dequeとsetにより1手あたり O(1) です。"
space: "O(K)：ヘビの長さは最大でも K + 1 マスです。"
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
