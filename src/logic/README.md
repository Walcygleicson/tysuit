# 🧩 Logic
## Utilitáros que simulam operadores de lógica booleana.
``` ts
import type { If } from "tynest"

// Exemplo de tipo que representa uma lâmpada com interruptor.
type Lights<On extends boolean> = If<On, "Lights on!", "Lights off!">

type A = Lights<true> // "Lights on!"
type B = Lights<false> // "Lights off!"
```