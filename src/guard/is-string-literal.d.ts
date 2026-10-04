import type { IfNever } from "../logic";
/**
* @private 🔒 internal-helper
*/
type _ValidateStringLiteral<S> = S extends string
  ? {} extends Record<S, never>
    ? false
    : true
  : false;


/**
 * Returns `true` if **`S`** is a string literal, otherwise `false`.
 *
 * ---
 * @template S The string to test.
 * @category *`guard > string`*
 *
 * @example
 * import type { IsStringLiteral } from "tysuit"
 *
 * type A = IsStringLiteral<"hello world"> // true
 * type B = IsStringLiteral<`hello ${string}`> // false
 * type C = IsStringLiteral<string> // false
 */
export type IsStringLiteral<S extends string> = IfNever<S, false, _ValidateStringLiteral<S>>