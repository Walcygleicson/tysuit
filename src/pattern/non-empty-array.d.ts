/**
 * Represents an array that must contain at least one element of type **`T`**.
 *
 * ---
 * @template T The type of the elements. Defaults to `unknown`.
 * @category *`pattern > array`*
 *
 * @example
 * import type { NonEmptyArray } from "tysuit"
 *
 * const a: NonEmptyArray = [1] // ✅ [unknown, ...unknown[]]
 * const b: NonEmptyArray<string> = ["hello"] // ✅ [string, ...string[]]
 * const c: NonEmptyArray = [] // ❌ ...source has 0 element(s) but target requires 1.
 */
export type NonEmptyArray<T = unknown> = [T, ...T[]];
