import type { IsAny } from "./is-any";
/**
 * Validates whether a string is entirely written in `Lowercase` and returns a boolean literal.
 *
 * ---
 * @template S The string to analyze.
 * @category *`guard > string`*
 * 
 * @example
 * import type { IsLowercase } from "tysuit"
 * 
 * type A = IsLowercase<"hello"> // true
 * type B = IsLowercase<" 123hello "> // true
 * type C = IsLowercase<"Hello"> // false
 * type D = IsLowercase<" "> // false
 * type E = IsLowercase<"1"> // false
 */
export type IsLowercase<S extends string> = 
  Lowercase<S> extends Uppercase<S>
    ? false // Trata strings vazias ou composta somente por caracteres não alfabéticos.
    : S extends Lowercase<S>
      ? IsAny<S> extends true? false : true // S = any retorna false
  : false