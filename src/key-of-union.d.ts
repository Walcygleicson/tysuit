/**
 * Returns the union of all keys present across the members of **`T`**. Unlike the native `keyof`, which returns only the keys common to all members of the union and discards the rest.
 *
 * ---
 * @template T The union of objects.
 * @category `object > union`
 *
 * @example
 * import type { KeyOfUnion } from "tysuit"
 *
 * type U = {a: number, x: string} | {a: number, y: string} | {a?: number, z: string}
 *
 * // 1️⃣ Comparison with native 'keyof':
 * type A1 = KeyOfUnion<U> // => "a" | "x" | "y" | "z"
 * type A2 = keyof U // => "a" (the only key common to all members of the union)
 *
 * // 2️⃣ No common properties in the union:
 * type B1 = KeyOfUnion<{a: string} | {b: number}> // => "a" | "b"
 * type B2 = keyof ({a: string} | {b: number}) // => never
 *
 * // 3️⃣ 'any' case:
 * type C1 = KeyOfUnion<any> // => string | number | symbol
 * type C2 = keyof any // => string | number | symbol
 */
export type KeyOfUnion<T extends object> = T extends unknown ? keyof T : never;