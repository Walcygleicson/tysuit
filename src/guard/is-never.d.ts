/**
 * Tests whether a type is strictly `never` and returns a boolean literal.
 *
 * ---
 * @template T The type to test.
 * @category *`guard`*
 *
 * @example
 * import type { IsNever } from "tysuit"
 *
 * type A = IsNever<never> // true
 * type B = IsNever<any> // false
 * type C = IsNever<unknown> // false
 */
export type IsNever<T> = [T] extends [never] ? true : false;
