# 🛡️ Guard
## Utilitários `type-guard` que validam qualquer tipo e retornam um literal booleano (**true** ou **false**)
```ts
import type {Includes, IsOptionalKey} from "tysuit"

// Verifica se um tipo está incluso em uma tupla:
type Tuple = [string, boolean, any, never]
type A = Includes<Tuple, never> // true
type B = Includes<Tuple, number> // false

// Verifica se uma propriedade de um objeto é opcional:
type Obj = {name: string, email?: string}
type C = IsOptionalKey<Obj, "email"> // true
type D = IsOptionalKey<Obj, "name"> // false
```