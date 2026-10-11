/**
 * Conditional type that returns **`X`** when type **`T`** is strictly equal to `any`; otherwise returns **`Y`**.
 *
 * ---
 * @template T The type to test.
 * @template X The type returned if **`T`** is `any`.
 * @template Y The type returned if **`T`** is not `any`.
 * @category *`logic`*
 *
 * @example
 * import type { IfAny } from "tysuit"
 * 
 * type A = IfAny<any, "is-any", "not-any"> // "is-any"
 * type B = IfAny<number, "is-any", "not-any"> // "not-any"
 */
export type IfAny<T, X, Y> =
  (<TT>() => TT extends T ? 1 : 2) extends <TT>() => TT extends any ? 1 : 2
    ? X
    : Y;
