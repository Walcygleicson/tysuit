import type { IfNever } from "../logic";

/** @private 🔒 internal-helper */
type _ValidateUnion<T, U = T, R = T extends U ? ([U] extends [T] ? false : true) : false> = boolean extends R
      ? true
      : R;

/**
 * Tests whether **`T`** is a non-collapsed union of types
 * and returns a boolean literal.
 *
 * ---
 * @template T A union of types.
 * @category *`guard`*
 *
 * @example
 * import type { IsUnion } from "tysuit"
 *
 * type A = IsUnion<number | string> // true
 * type B = IsUnion<"hello" | "world"> // true
 * type C = IsUnion<any> // false
 * type D = IsUnion<"hello" | string> // false (collapses to string)
 */
export type IsUnion<T> = IfNever<T, false, _ValidateUnion<T>>
