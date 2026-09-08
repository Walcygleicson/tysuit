# #️⃣ Array
## Utilitários que tratam **arrays**/**tuplas**.
```ts
import type { BuildTuple } from "tysuit"

// Construa uma tupla de comprimento fixo e elementos tipados automaticamente:
type T = "a" | "b" | "c"
type A = BuildTuple<3, T> // [("a" | "b" | "c"), ("a" | "b" | "c"), ("a" | "b" | "c")]
```
- Os utilitários `type-guard` deste tipo podem ser encontrados na categoria [./guard](https://github.com/Walcygleicson/tysuit/tree/main/src/guard).