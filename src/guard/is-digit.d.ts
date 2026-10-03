import type { IfNever } from "../logic";

/**
* @private
* 🔒 internal-helper
*/
type _Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';

/**
* @private
* 🔒 internal-helper
*
* ---
* Valida se a string é composta somente por dígitos.
*/
type _ValidateDigits<S extends string> = S extends ''
  ? false
  : S extends `${infer Head}${infer Tail}`
    ? Head extends _Digit
      ? Tail extends ''
        ? true
        : IsDigit<Tail>
      : false
    : false;

/**
 * Tests whether a string **`S`** is composed exclusively of digits
 * and returns a boolean literal.
 *
 * ---
 * @template S The string to test.
 * @category *`guard > string > number`*
 *
 * @example
 * import type { IsDigit } from "tysuit"
 *
 * type A = IsDigit<"123"> // true
 * type B = IsDigit<"12a"> // false
 * type C = IsDigit<" "> // false
 * type D = IsDigit<"1.5"> // false (contains ".")
 */
export type IsDigit<S extends string> = IfNever<S, false, _ValidateDigits<S>>

