import type { _NamingCaseSep } from '../_internal/_naming-case-sep';
import type { IsLowercase } from './is-lowercase';
import type { IsStringLiteral } from './is-string-literal';

/**
* @private
* 🔒 internal-helper
*
* ---
* Implementa a lógica de validação do utilitário principal.
*/
type _ValidateCamelCase<S extends string> = 
  S extends `${infer First}${string}`
    ? IsLowercase<First> extends true // Primeiro caractere precisa ser alfabético e minúsculo. IsLowercase retorna false para não alfabéticos.
      ? S extends `${string}${_NamingCaseSep | " "}${string}` // Separadores inválidos.
        ? false
        : true
      : false // Primeiro caractere maiúsculo. PascalCase, não camelCase
    : false

/**
 * Tests whether a string **`S`** is in `camelCase` format and returns a boolean literal.
 *
 * ---
 * @template S The string to analyze.
 * @category *`guard > string`*
 *
 * @example
 * import type { IsCamelCase } from "tysuit"
 *
 * type A = IsCamelCase<"helloWorld"> // true
 * type B = IsCamelCase<"hello"> // true
 * type C = IsCamelCase<"HelloWorld">  // false (PascalCase)
 * type D = IsCamelCase<""> // false
 * type E = IsCamelCase<"123"> // false
 */
export type IsCamelCase<S extends string> = IsStringLiteral<S> extends true? _ValidateCamelCase<S> : false // IsStringLiteral já valida casos de any, never e genérico string.