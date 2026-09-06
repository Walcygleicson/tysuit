import type { IsEqual } from "../guard";

/**
 * Empacota a lógica neste utilitário para proteger o parâmetro **`Acc`** que é um acumulador interno do tipo.
 * @private
 */
type _SplitChars<S extends string, Acc extends string[] = []> = IsEqual<S, any> extends true? never : S extends `${infer Head}${infer Rest}`
  ? _SplitChars<Rest, [...Acc, Head]>
  : Acc;

/**
 * Returns a tuple containing the characters of a string literal.
 * 
 * ---
 * @template S The string to split.
 * @category *`string`*
 * 
 * @example
 * import type { Split } from "tynest";
 * 
 * type A = Split<"Hello"> // ["H", "e", "l", "l", "o"]
 * type B = Split<""> // []
 * type C = Split<`1${234}`> // ["1", "2", "3", "4"]
 */
export type Split<S extends string> = _SplitChars<S>