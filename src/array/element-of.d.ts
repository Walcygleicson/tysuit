import type { IfAny } from "../logic";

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
 * type A = ElementOf<[1, 2, 3]> // 1 | 2 | 3
 * type B = ElementOf<string[]> // string
 * type C = ElementOf<[1, 2, string?]> // 1 | 2 | string | undefined (optional element produces undefined)
 * type D = ElementOf<[]> // never
 */
export type ElementOf<T extends readonly unknown[]> = IfAny<T, never, T[number]>