/**
 * Returns `true` when **`A`** is exactly equal to **`B`**, otherwise `false`.
 *
 * ---
 * @template A The first type for comparison.
 * @template B The second type for comparison.
 * @category `guard > universal`
 *
 * @example
 * import type { IsEqual } from "tysuit"
 *
 * // 1️⃣ Literal and generic:
 * type A1 = IsEqual<string, string> // => true
 * type A2 = IsEqual<string, "foo"> // => false
 *
 * // 2️⃣ Union of types:
 * type B1 = IsEqual<string | number, string | number> // => true
 * type B2 = IsEqual<string | number, string | 0> // => false
 *
 * // 3️⃣ Object:
 * type C1 = IsEqual<{a: string, b: {x: any}}, {a: string, b: {x: any}}> // => true
 * type C2 = IsEqual<{a: string, b: {x: any}}, {a: string, b: {x: number}}> // => false
 * type C3 = IsEqual<{a: number}, {b?: number}> // => false
 * type C4 = IsEqual<{a: number}, { readonly b: number}> // => false
 *
 * // 4️⃣ Array:
 * type D1 = IsEqual<[0, 1, 2], [0, 1, 2]> // => true
 * type D2 = IsEqual<[0, 1, 2], number[]> // => false
 * type D3 = IsEqual<[0, 1, 2], [0, 1, 2?]> // => false
 * type D4 = IsEqual<number[], readonly number[]> // => false
 *
 * // 5️⃣ 'any', 'never' and 'unknown':
 * type E1 = IsEqual<any, any> // => true
 * type E2 = IsEqual<any, string> // => false
 * type E3 = IsEqual<never, any> // => false
 * type E4 = IsEqual<unknown, any> // => false
 */
export type IsEqual<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
