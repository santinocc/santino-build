---
title: "Valid Parentheses"
problem: "Return True if every bracket in the string (), [], {} is closed by the right type, in the right order."
pattern: stack
order: 9
needed: "Stack (LIFO): the last bracket opened must be the first one closed."
time: "O(L): one pass over the string, with O(1) work per character."
space: "O(L): the stack holds at most every opener."
translationStatus: approved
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
