/**
 * Separates the first character of a string from the rest and returns the resulting pair in a tuple `[Head, Tail]`.
 *
 * ---
 * @template S The string to split.
 * @category *`string`*
 *
 * @example
 *
 * import type { SplitAtHead } from "tybox"
 *
 * type A = SplitAtHead<"Hello"> // ["H", "ello"]
 */
export type SplitAtHead<S extends string> = S extends `${infer First}${infer Rest}` ? [First, Rest] : ['', ''];
