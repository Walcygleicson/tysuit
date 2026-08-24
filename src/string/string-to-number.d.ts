import { NumericString } from "../pattern/numeric-string";

/**
 * Converts a numeric string literal into its corresponding numeric literal.  
 * Returns `never` if the string does not match a number convertible to the `number` type.
 * 
 * ---
 * @template S The valid numeric string literal. Although the **`NumericString`** type is more permissive, only canonical representations of numbers are converted to the corresponding `number` type.
 * @category *`string > number`*
 * 
 * @example
 * import type { StringToNumber } from "tybox"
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
export type StringToNumber<S extends NumericString> = S extends `${infer N extends number}`
    ? `${N}` extends S? N : never // Confere se S é EXATAMENTE como N seria escrito de volta como string
    : never;