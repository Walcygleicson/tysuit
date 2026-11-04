/**
 * Removes the `readonly` modifier from all properties of **`T`**.
 *
 * ---
 * @template T The target type.
 * @category *`object`*
 *
 * @example
 * import type { Mutable } from "tysuit"
 *
 * // 1️⃣ Common example:
 * type A = Mutable<{ readonly a: string, readonly b?: number}> // { a: string, b?: number }
 * type B = Mutable<{ readonly a: string} | { readonly b?: number }> // {a: string} | {b?: number}
 *
 * // 2️⃣ Array:
 * type C = Mutable<readonly [0, 1, 2]> // [0, 1, 2]
 *
 * // 3️⃣ 'any' case:
 * type D = Mutable<any> // {[x: string]: any}
 *
 */
export type Mutable<T> = { -readonly [K in keyof T]: T[K] };
