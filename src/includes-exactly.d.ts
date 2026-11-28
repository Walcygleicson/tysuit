import type { UnknownArray } from "./array-basics";
import type { IsEqual } from "./is-equal"

/**
 * @internal Retorna `true` se algum membro da união **`M`** for exatamente igual a **`U`**.
 */
type _SomeMember<M, U> = M extends unknown ? IsEqual<M, U> : never;

/**
 * Returns `true` when **`T`** includes some element exactly equal to **`U`**, otherwise `false`.
 *
 * ---
 * @template T The target array or tuple to search.
 * @template U The element to be searched within **`T`**.
 * @category `array > guard`
 *
 * @example
 * import type { IncludesExactly } from "tysuit"
 *
 * // 1️⃣ Tuple:
 * type A1 = IncludesExactly<[0, 1, 2], 2> // => true
 * type A2 = IncludesExactly<[0, 1, 2], number> // => false
 * type A3 = IncludesExactly<[0, 1, 2], 0 | 1> // => false
 * type A4 = IncludesExactly<[0 | 1], 0 | 1> // => true
 * type A5 = IncludesExactly<[0 | 1], 1> // => false
 *
 * // 2️⃣ Generic array:
 * type B1 = IncludesExactly<(number | string)[], string> // => true
 * type B2 = IncludesExactly<(number | string)[], any> // => false
 *
 * // 3️⃣ Union of array:
 * type C1 = IncludesExactly<[0, 1] | [1, 2], 1> // => true
 * type C2 = IncludesExactly<[0, 1] | [2, 3], 1> // => boolean (only one of the members includes the element '1')
 *
 * // 4️⃣ Optional element:
 * type D1 = IncludesExactly<[0, 1?], 1 | undefined> // => true
 * type D2 = IncludesExactly<[0, 1?], 1> // => false
 *
 * // 5️⃣ 'any' and 'never' case:
 * type E1 = IncludesExactly<any, any> // => true
 * type E2 = IncludesExactly<never, never> // => never
 */
export type IncludesExactly<T extends UnknownArray, U> = T extends unknown
  ? number extends T["length"]
    ? true extends _SomeMember<T[number], U> ? true : false
    : // Tupla fixa: compara cada elemento por inteiro, sem recursão
      true extends { [K in keyof T]: IsEqual<T[K], U> }[number] ? true : false
  : never;