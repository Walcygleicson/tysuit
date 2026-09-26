
/**
* @private
* 🔒 internal-helper
*
* ---
* String que equivale semanticamente ao número zero.
*/
type _ZeroLikeString = "-0" | `${"-" | ""}0.0${number | ""}`

/**
 * Converts a numeric string literal into its corresponding numeric literal. Returns `never` if the string does not match a number convertible to the `number` type.
 * 
 * ---
 * @template S The numeric string literal.
 * @category *`string > number`*
 * 
 * @example
 * import type { StringToNumber } from "tysuit"
 * 
 * type A = StringToNumber<"1"> // 1
 * type B = StringToNumber<"1.5"> // 1.5
 * type C = StringToNumber<"-50"> // -50
 * 
 * // Results in never:
 * type D = StringToNumber<"abc"> // never
 * type E = StringToNumber<"001"> // never (cannot convert to octal 001)
 * type F = StringToNumber<" 10  "> // never
 */
export type StringToNumber<S extends string> = S extends `${infer N extends number}`
    ? `${N}` extends S? N : S extends _ZeroLikeString? 0 : never // Valida se S é exatamente como N seria escrito de volta como string
    : never;


