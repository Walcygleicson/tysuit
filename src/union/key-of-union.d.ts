/**
 * Returns the union of all keys present in every member of **`T`**. Unlike the native `keyof`, which returns only the keys common to all members of the union and discards the rest.
 *
 * ---
 * @template T The union of objects.
 * @category *`union > object`*
 *
 * @example
 * import type { KeyOfUnion } from "tysuit"
 *
 * type Union = {a: number, x: string} | {a: number, y: string} | {a?: number, z: string}
 *
 * // 1️⃣ Comparison KeyOfUnion<> vs. native keyof.
 * type A = KeyOfUnion<Union> // "a" | "x" | "y" | "z"
 * type B = keyof Union // "a" (the only key common to all members of the union)
 */
export type KeyOfUnion<T> = T extends unknown ? keyof T : never;