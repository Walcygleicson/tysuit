import type { IsStringLiteral } from "../guard";
import type { IfAnyOrNever } from "../logic";
import type { Split } from "./split";

/**
 * Returns the length of a string literal. Returns `number` for non-literals or semi-literal strings whose type cannot guarantee a fixed length.
 *
 * ---
 * @template S The target string.
 * @category *`string`*
 *
 * @example
 * import type { StringLength } from "tysuit"
 *
 * type A = StringLength<"hello"> // 5
 * type B = StringLength<"a" | "abc"> // 1 | 3
 *
 * // The type cannot guarantee the string length:
 * type C = StringLength<string> // number
 * type D = StringLength<`hello${string}`> // number (may be 5 or infinitely longer)
 * type E = StringLength<"abc" | string> // number (1 | number collapses to number)
 */
export type StringLength<S extends string> = IfAnyOrNever<S, never, IsStringLiteral<S> extends true? Split<S>["length"] : number>