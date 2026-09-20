import type { IsUppercase } from './is-uppercase';
import type { IsStringLiteral } from './is-string-literal';
import type { _NamingCaseSep } from '../_internal/_naming-case-sep';

/**
* @private
* 🔒 internal-helper
*
* ---
* Implementa a validação do utilitário principal.
*/
type _ValidatePascalCase<S> = S extends `${infer F}${string}`
  ? IsUppercase<F> extends true
    ? S extends `${string}${_NamingCaseSep | ' '}${string}`
      ? false
      : IsUppercase<S> extends true
        ? false
        : true
    : false
  : false;

/**
 * Tests whether a string **`S`** is written in `PascalCase` format and returns a boolean literal.
 *
 * ---
 * @template S The string to validate.
 * @category *`guard > string`*
 *
 * @example
 * import type { IsPascalCase } from "tysuit"
 *
 * type A = IsPascalCase<"HelloWorld"> // true
 * type B = IsPascalCase<"helloWorld"> // false (camelCase)
 * type C = IsPascalCase<"Hello-World"> // false
 */
export type IsPascalCase<S extends string> =
  IsStringLiteral<S> extends true ? _ValidatePascalCase<S> : false;
