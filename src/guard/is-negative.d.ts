/**
 * Validates whether a number or bigint is negative and returns a boolean literal.
 *
 * ---
 * @template T The number to validate.
 * @category *`(guard, number)`*
 *
 * @example
 * import type { IsNegative } from "tybox"
 *
 * type A = IsNegative<-5> // true
 * type B = IsNegative<-1.5> // true
 * type C = IsNegative<5> // false
 *
 * // Bigint:
 * type D = IsNegative<-100n> // true
 * type E = IsNegative<100n> // false
 */
export type IsNegative<N extends number | bigint> = `${N}` extends `-${string}`
  ? true
  : false;
