import type { IfNever } from "../logic";

/**
 * Valida se um número é float.
* @private 🔒 internal-helper
*/
type _ValidateFloat<N extends number> = number extends N
    ? false
    : [N extends N ? [`${N}`] extends [`${bigint}`] ? false : true : never] extends [true]
      ? true
      : false;

/**
 * Returns `true` if **`N`** is a floating-point numeric literal,
 * otherwise `false`.
 *
 * ---
 * @template N The numeric literal.
 * @category *`guard > number`*
 *
 * @example
 * import type { IsFloat } from "tysuit"
 *
 * type A = IsFloat<1.5> // true
 * type B = IsFloat<1.5 | 2.5> // true
 * type C = IsFloat<2> // false
 * type D = IsFloat<1.5 | 2> // false
 */
export type IsFloat<N extends number> = IfNever<N, false, _ValidateFloat<N>>