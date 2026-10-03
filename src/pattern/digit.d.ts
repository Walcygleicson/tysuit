import type { IsDigit } from "../guard";
/**
 * Constrains a string literal **`S`** to contain exclusively digits;
 * otherwise, returns `never`.
 *
 * ---
 * @template S The target string.
 * @category *`pattern > guard > string > number`*
 *
 * @example
 * import type { Digit } from "tysuit"
 *
 * type A = Digit<"123"> // "123"
 * type B = Digit<"12a"> // never
 * type C = Digit<"1.5"> // never ("." is invalid)
 * type D = Digit<string> // never
 */
export type Digit<S extends string> = IsDigit<S> extends true? S : never