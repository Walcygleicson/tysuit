import type { IsAny } from '../guard/is-any';
import type { NonRecursive } from '../union';

/**
 * Makes all properties of **`T`** recursively `readonly`.
 *
 * ---
 * @template T The object for filtering.
 * @category *`object`*
 *
 * @example
 * import type { ReadonlyDeep } from "tysuit"
 *
 * // 1️⃣ Common example:
 * type A = ReadonlyDeep<{a: number, b: {x: string}}> // { readonly a: number, readonly b: { readonly x: string}}
 *
 * // 2️⃣ 'array' case:
 * type B = ReadonlyDeep<{a: [{x: number}]}> // { readonly a: readonly [{ readonly x: number}]}
 * type C = ReadonlyDeep<["foo", [{x: number}]]> // readonly ["foo", readonly[{ readonly x: number}]]
 *
 * // 3️⃣ 'any' case:
 * type D = ReadonlyDeep<any> // any
 */
export type ReadonlyDeep<T> =
  IsAny<T> extends true
    ? any
    : T extends NonRecursive
      ? T
      : T extends object
        ? { readonly [K in keyof T]: ReadonlyDeep<T[K]> }
        : T;