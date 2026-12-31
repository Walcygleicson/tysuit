/**
 * Returns `true` if **`S`** is a string literal, otherwise `false`.
 *
 * ---
 * @template S The string to inspect.
 * @category `string > guard`
 *
 * @example
 * import type { IsStringLiteral } from "tysuit"
 *
 * // 1️⃣ String literal:
 * type A = IsStringLiteral<"hello world"> // => true
 *
 * // 2️⃣ Interpolation with 'string' generic:
 * type B = IsStringLiteral<`hello ${string}`> // => false
 *
 * // 3️⃣ 'string' generic:
 * type C = IsStringLiteral<string> // => false
 *
 * // 4️⃣ 'any' and 'never' case:
 * type D1 = IsStringLiteral<any> // => false
 * type D2 = IsStringLiteral<never> // => never
 */
export type IsStringLiteral<S extends string> = S extends string
    ? {} extends Record<S, never>
      ? false
      : true
    : false