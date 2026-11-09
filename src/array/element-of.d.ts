/**
 * Returns a union of the element types of a tuple or array. Returns `never` for an empty array `[]`.
 *
 * ---
 * @template T The target array.
 * @category *`array`*
 *
 * @example
 * import type { ElementOf } from "tysuit"
 *
 * // 1️⃣ Fixed tuple:
 * type A = ElementOf<[1, 2, 3]> // 1 | 2 | 3
 * type B = ElementOf<[1, 2, string?]> // 1 | 2 | string | undefined (optional element produces undefined)
 *
 * // 2️⃣ Rest element:
 * type C = ElementOf<[0, 1, ...string[]]> // 0 | 1 | string
 *
 * // 3️⃣ Array of unknown length:
 * type D = ElementOf<string[]> // string
 *
 * // 4️⃣ Empty array:
 * type E = ElementOf<[]> // never
 *
 * // 5️⃣ 'any[]' case:
 * type F = ElementOf<any[]> // any
 */
export type ElementOf<T extends readonly unknown[]> = T[number];
