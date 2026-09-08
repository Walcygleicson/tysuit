# 🗃️ Object
# Utilitários que manipulam objetos no geral.
```ts
import type { Mutable } from "tysuit";

type ReadonlyObject = {readonly name: "John", readonly age: 21};

const obj: Mutable<ReadonlyObject> = {name: "John", age: 21};
obj.name = "Alice" // ✅
obj.age = 19 // ✅
```
- Os utilitários `type-guard` deste tipo podem ser encontrados na categoria [./guard](https://github.com/Walcygleicson/tysuit/tree/main/src/guard).