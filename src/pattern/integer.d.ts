import type { IsInteger } from '../guard';

/**
 * Constrains **`N`** to an integer numeric literal; otherwise,
 * returns `never`.
 *
 * ---
 * @template N The numeric literal.
 * @category *`pattern > number`*
 *
 * @example
 * import type { Integer } from "tysuit"
 *
 * type A = Integer<123> // 123
 * type B = Integer<1.5> // never
 * type C = Integer<number> // never
 */
export type Integer<N extends number> = IsInteger<N> extends true ? N : never;