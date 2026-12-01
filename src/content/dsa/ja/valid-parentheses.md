---
title: "有効な括弧"
problem: "文字列中の括弧 (), [], {} がすべて、正しい種類で正しい順序で閉じられていれば True を返します。"
pattern: stack
order: 9
needed: "スタック（LIFO）：最後に開いた括弧が最初に閉じられなければなりません。"
time: "O(L)：文字列を1回走査し、1文字あたりの処理は O(1) です。"
space: "O(L)：スタックは最大ですべての開き括弧を保持します。"
translationStatus: draft
---

```python
def is_valid(s):
    # ===== SETUP =====
    stack = []
    pairs = {")": "(", "}": "{", "]": "["}     # closer -> its opener
    # ===== END SETUP =====

    for ch in s:
        if ch in pairs:                        # a closer
            if not stack or stack[-1] != pairs[ch]:
                return False                   # nothing to close, or wrong type
            stack.pop()
        else:                                  # an opener
            stack.append(ch)

    return len(stack) == 0                     # leftover openers = invalid
```
