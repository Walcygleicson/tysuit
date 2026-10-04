import type { IfNever } from "../logic";

/**
 * Returns `true` if **`N`** is a numeric literal, otherwise `false`.
 *
 * ---
 * @template N The number to test.
 * @category *`guard > number`*
 *
 * @example
 * import type { IsNumberLiteral } from "tysuit"
 *
 * // True:
 * type A = IsNumberLiteral<123> // true
 * type B = IsNumberLiteral<1 | 2 | 3> // true
 *
 * // False:
 * type C = IsNumberLiteral<number> // false
 * type D = IsNumberLiteral<1 | 2 | number> // false
 */
type IsNumberLiteral<N extends number> = IfNever<N, false, [number] extends [N] ? false : true>
