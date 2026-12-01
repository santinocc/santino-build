---
title: "Paréntesis válidos"
problem: "Devuelve True si cada paréntesis, corchete o llave de la cadena se cierra con el tipo correcto y en el orden correcto."
pattern: stack
order: 9
needed: "Pila (LIFO): el último paréntesis abierto debe ser el primero en cerrarse."
time: "O(L): una pasada por la cadena, con trabajo O(1) por carácter."
space: "O(L): la pila guarda como máximo todos los paréntesis de apertura."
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
