import type { _CaseSep } from './_internal/_case-sep';
import type { IsLowercase } from './is-lowercase';
import type { Whitespace } from './whitespace';

/**
 * Returns `true` when **`S`** is written in `"camelCase"` format, otherwise `false`.
 * 
 * ---
 * @template S The string to inspect.
 * @category `string > guard`
 * 
 * @example
 * import type { IsCamelCase } from "tysuit"
 * 
 * // 1️⃣ Valid format:
 * type A1 = IsCamelCase<"helloWorld"> // => true
 * type A2 = IsCamelCase<"hello"> // => true
 * type A3 = IsCamelCase<"userID"> // => true (the "ID" segment is interpreted as an acronym by the type and is accepted)
 * type A4 = IsCamelCase<"hello123"> // => true
 * 
 * // 2️⃣ Invalid format:
 * type B1 = IsCamelCase<"HelloWorld"> // => false (PascalCase)
 * type B2 = IsCamelCase<"HTMLDivElement"> // => false
 * type B3 = IsCamelCase<"123helloWorld"> // => false (must start with a letter)
 * type B4 = IsCamelCase<"hello-World"> // => false (mixing kebab-case with camelCase)
 * type B5 = IsCamelCase<""> // => false
 * 
 * // 3️⃣ Interpolation:
 * type C1 = IsCamelCase<`${Lowercase<"HELLO">}World`> // => true (produces "helloWorld")
 * type C2 = IsCamelCase<`hello${string}`> // => boolean
 * type C3 = IsCamelCase<`hello${Capitalize<string>}`> // => boolean
 * 
 * // 4️⃣ 'string', 'any' and 'never' case:
 * type D1 = IsCamelCase<string> // => boolean
 * type D2 = IsCamelCase<any> // => boolean
 * type D3 = IsCamelCase<never> // => never
 */
export type IsCamelCase<S extends string> = S extends unknown
  ? {} extends Record<S, never> // Strings não literais possuem formato indeterminado.
    ? boolean
    : _ValidateCamelCase<S>
  : never;


/** @internal Valida a estrutura de uma string literal em `"camelCase"`. */
type _ValidateCamelCase<S extends string> = S extends `${infer First}${string}`// Extrai o primeiro caractere e rejeita strings vazias.
    ? IsLowercase<First> extends true// Exige um caractere inicial alfabético e minúsculo.
      ? S extends `${string}${_CaseSep | Whitespace}${string}` // Rejeita separadores e caracteres de espaçamento.
        ? false
        : true
      : false
    : false;