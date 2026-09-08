# 🔤 String
## Utilitários que tratam o tipo **string**.
```ts
import type { Split } from "tysuit"

// Quebra uma string em caracteres individuais e as retornam em uma tupla:
type Chars = Split<"Hello"> // ["H", "e", "l", "l", "o"]
```
- Os utilitários `type-guard` deste tipo se encontram na categoria [./guard](https://github.com/Walcygleicson/tysuit/tree/main/src/guard).