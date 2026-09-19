import type { IsEqual, IsNever } from "../guard";

/**
 * Returns **`X`** when type **`T`** is strictly `any` or `never`; otherwise returns **`Y`**.
 * 
 * ---
 * @template T The type to test.
 * @template X The return type if **`T`** is `any` or `never`.
 * @template Y The return type if **`T`** is neither `any` nor `never`.
 * @category *`logic`*
 * 
 * @example
 * import type { IfAnyNever } from "tysuit"
 * 
 * // Simulates a utility that throws an error when any or never is passed:
 * type InvalidTypeError<T> = IfAnyNever<T, "Error: Invalid 'any' | 'never'", "Pass">
 * 
 * type A = InvalidTypeError<any> // "Error: Invalid 'any' | 'never'"
 * type B = InvalidTypeError<never> // "Error: Invalid 'any' | 'never'"
 * type C = InvalidTypeError<string> // "Pass"
 */
export type IfAnyOrNever<T, X, Y> = IsEqual<T, any> extends true? X : IsNever<T> extends true ? X : Y