import type { IsLowercase } from './is-lowercase';
import type { IfNever } from '../logic';

/**
* @private
* 🔒 internal-helper
*
* ---
* Implementa a lógica pricipal para `IsCamelCase`.
*/
type _ValidateCamelCase<S extends string> = S extends `${infer First}${string}`
  ? IsLowercase<First> extends true // Primeiro caractere precisa ser alfabético e minúsculo. IsLowercase retorna false para não alfabéticos.
    ? S extends `${string}${' ' | '_' | '.' | '-'}${string}` // Separadores inválidos.
      ? false
      : true
    : false // Primeiro caractere maiúsculo. PascalCase, não camelCase
  : false;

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
export type IsCamelCase<S extends string> = IfNever<S, false, _ValidateCamelCase<S>>;