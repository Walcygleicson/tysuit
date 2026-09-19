/**
 * Conditional type that returns **`X`** when type **`T`** is strictly equal to `never`; otherwise returns **`Y`**.
 *
 * ---
 * @template T The type to test.
 * @template X The type returned if **`T`** is `never`.
 * @template Y The type returned if **`T`** is not `never`.
 * @category *`logic`*
 *
 * @example
 * import type { IfNever } from "tysuit"
 *
 * type A = IfNever<never, "is-never", "not-never"> // "is-never"
 * type B = IfNever<string, "is-never", "not-never"> // "not-never"
 * type C = IfNever<any, "is-never", "not-never"> // "not-never"
 */
export type IfNever<T, X, Y> = [T] extends [never] ? X : Y;
