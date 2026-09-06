/**
 * Removes the `readonly` modifier from all members of **`T`,** making them mutable. This also applies to arrays declared as `readonly T[]`.
 *
 * ---
 * @template T The target type.
 * @category *`object > array`*
 *
 * @example
 * import type { Mutable } from "tynest"
 * 
 * // Objects:
 * type A = Mutable<{ readonly a: string; readonly b: number }> // { a: string; b: number }
 * 
 * // Arrays:
 * type B = Mutable<readonly [number, string]> // [number, string]
 * 
 * const arr: B = [1, "hello"]
 * arr[0] = 2 //✅ Mutable
 * arr[1] = "foo" //✅ Mutable
 */

export type Mutable<T> = { -readonly [K in keyof T]: T[K] };
