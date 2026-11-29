import type { IsEqual } from "./is-equal";

/**
 * Returns `true` if **`T`** has any optional key, otherwise `false`.
 *
 * ---
 * @template T The type for search.
 * @category `object > guard`
 *
 * @example
 * import type { HasOptional } from "tysuit"
 *
 * // 1️⃣ Common case:
 * type A1 = HasOptional<{a: number, b?: string}> // true
 * type A2 = HasOptional<{a: number, b: string}> // false
 * type A3 = HasOptional<object> // false
 * type A4 = HasOptional<{[x: string]: any}> // false
 *
 * // 2️⃣ Hybrid of named property + index signature:
 * type B1 = HasOptional<{a?: number, [x: string]: any}> // true
 * type B2 = HasOptional<{a: number, [x: string]: any}> // false
 *
 * // 3️⃣ Union of types:
 * type C1 = HasOptional<{a: number} | {b: string}> // false
 * type C2 = HasOptional<{a?: number} | {b?: string}> // true
 * type C3 = HasOptional<{a?: number} | {b: string}> // boolean
 *
 * // 4️⃣ 'any' case:
 * type D = HasOptional<any> // boolean
 */
export type HasOptional<T extends object> = IsEqual<T, any> extends true
  ? boolean
  : [T] extends [never]
    ? false
    : T extends unknown
      ? T extends Required<T> ? false : true
      : never;