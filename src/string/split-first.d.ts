import type { IsEqual } from "../guard"

/**
 * Separates the first character of a string from the rest and returns the resulting pair in a tuple `[First, Rest]`.
 *
 * ---
 * @template S The string to split.
 * @category *`string`*
 *
 * @example
 *
 * import type { SplitFirst } from "tynest"
 *
 * type A = SplitFirst<"Hello"> // ["H", "ello"]
 * type B = SplitFirst<string> // [string, string]
 */
export type SplitFirst<S extends string> = IsEqual<S, any> extends true? never :
    S extends `${infer First}${infer Rest}`
    ? [First, Rest]
        : S extends ""? ["", ""] : [string, string]
