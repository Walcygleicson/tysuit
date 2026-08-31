import { Includes } from "./includes";
import type { IsEqual } from "./is-equal";

/**
 * Validates whether an array **`T`** is marked as `readonly` and returns a boolean literal.
 * 
 * ---
 * @template T The target array.
 * @category *`guard > array`*
 * 
 * @example
 * import type { IsReadonlyArray } from "tynest"
 * 
 * type A = IsReadonlyArray<["foo", "bar"]> // false
 * type B = IsReadonlyArray<readonly ["foo", "bar"]> // true
 * type C = IsReadonlyArray<readonly any[]> // true
 */
export type IsReadonlyArray<T extends readonly unknown[]> = Includes<[any, never], T> extends true
    ? false // Fallback para any e never.
    : IsEqual<T, { -readonly [K in keyof T]: T[K] }> extends true ? false : true;
