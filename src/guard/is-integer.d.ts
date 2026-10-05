import type { IfNever } from "../logic";

/**
 * Returns `true` if **`N`** is an integer numeric literal, otherwise `false`.
 *
 * ---
 * @template N The numeric literal.
 * @category *`guard > number`*
 *
 * @example
 * import type { IsInteger } from "tysuit"
 *
 * type A = IsInteger<1> // true
 * type B = IsInteger<1 | 2> // true
 * type C = IsInteger<1.5> // false
 * type D = IsInteger<1 | 2 | 1.5> // false
 * type E = IsInteger<number> // false
 */
export type IsInteger<N extends number> = IfNever<N, false,
  number extends N
    ? false
    : 
      [`${N}`] extends [`${bigint}`]
      ? true
      : false>
