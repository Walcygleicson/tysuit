import type { IsEqual } from "./is-equal";

/**
 * Returns `true` if **`T`** has any optional key, otherwise `false`.
 *
 * ---
 * @template T The type for analysis.
 * @category *`guard > object`*
 *
 * @example
 * import type { HasOptional } from "tysuit"
 *
 * // 1️⃣ Common case:
 * type A = HasOptional<{a: number, b?: string}> // true
 * type B = HasOptional<{a: number, b: string}> // false
 * type C = HasOptional<object> // false
 * type D = HasOptional<{[x: string]: any}> // false
 *
 * // 2️⃣ Hybrid of named property + index signature:
 * type E = HasOptional<{a?: number, [x: string]: any}> // true
 * type F = HasOptional<{a: number, [x: string]: any}> // false
 *
 * // 3️⃣ Union of types case:
 * type G = HasOptional<{a: number} | {b: string}> // false
 * type H = HasOptional<{a?: number} | {b?: string}> // true
 * type I = HasOptional<{a?: number} | {b: string}> // boolean
 *
 * // 4️⃣ 'any' case:
 * type J = HasOptional<any> // boolean
 */
export type HasOptional<T extends object> = IsEqual<T, any> extends true
  ? boolean
  : [T] extends [never]
    ? false
    : T extends unknown
      ? T extends Required<T> ? false : true
      : never;