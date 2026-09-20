import type { IfNever } from "../logic";
/**
* @private
* 🔒 internal-helper
*
* ---
* Implementa a lógica de validação do utilitário principal.
*/
type _ValidateStringLiteral<S> = S extends string
  ? {} extends Record<S, never>
    ? false
    : true
  : false;


/**
 * Tests whether a string **`S`** is a string literal and returns a boolean literal.
 * 
 * ---
 * @template S The string to analyze.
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
