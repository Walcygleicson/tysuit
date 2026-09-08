/**
 * Tests whether **`T`** is strictly `any` and returns a boolean literal. Safe alternative to `"T extends any ? true : false"` which always returns true for any type.
 *
 * ---
 * @template T The base type to test.
 * @category *`guard`*
 *
 * @example
 * import type { IsAny } from "tysuit"
 *
 * type A = IsAny<any> // true
 * type B = IsAny<string> // false
 * type C = IsAny<never> // false
 */
export type IsAny<T> = 0 extends 1 & T ? true : false;
