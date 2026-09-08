# 📐 Pattern
## Utilitários que definem restrições de formato que variáveis e parâmetros devem seguir. Estes tipos não transformam nem validam dinamicamente outros tipos como a maioria das demais categorias fazem.
```ts
import type { RGBTuple } from "tysuit"

// O valor da variável deve ser uma tupla que representa uma cor RGB.
const color1: RGBTuple = [46, 139, 87] //✅ Cor verde oceano.
const color2: RGBTuple = [0, 45, 288] //❌ "Type '288' cannot be assigned to type 'B'. ts(2322)"
const color3: RGBTuple = [0, 46] //❌ "...Source has 2 elements, but target allows only 3. ts(2322)"
```
- Os utilitários `type-guard` destes tipos se encontram na categoria [./guard](https://github.com/Walcygleicson/tysuit/tree/main/src/guard).