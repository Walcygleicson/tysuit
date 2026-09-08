
# 🔢 Number
## Utilitários que tratam os tipos **number** e **bigint**.
```ts
import type { Absolute } from "tysuit"

// Obtém o valor absoluto de um número ou bigint:
type A = Absolute<-5> // 5
type B = Absolute<-1.5> // 1.5
type C = Absolute<-123n> // 123n
```
- Os utilitários `type-guard` destes tipos se encontram na categoria [./guard](https://github.com/Walcygleicson/tysuit/tree/main/src/guard).