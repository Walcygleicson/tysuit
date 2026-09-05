import type { IsAny } from "./is-any";
/**
 * Validates whether a string is entirely written in `Uppercase` and returns a boolean literal.
 *
 * ---
 * @template S The string to analyze.
 * @category *`guard > string`*
 *
 * @example
 * import type { IsUppercase } from "tynest"
 *
 * type A = IsUppercase<"HI"> // true
 * type B = IsUppercase<"HI123"> // true
 * type C = IsUppercase<"hi"> // false
 * type D = IsUppercase<"123"> // false
 */
export type IsUppercase<S extends string> = 
  Lowercase<S> extends Uppercase<S>
    ? false // Trata strings vazias ou composta somente por caracteres não alfabéticos.
    : S extends Uppercase<S>
      ? IsAny<S> extends true? false : true // S = any retorna false
  : false