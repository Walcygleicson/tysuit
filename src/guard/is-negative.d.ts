import type { IsNever } from "./is-never";

/**
 * Validates whether a number or bigint is negative and returns a boolean literal.
 *
 * ---
 * @template T The number to validate.
 * @category *`guard > number`*
 *
 * @example
 * import type { IsNegative } from "tysuit"
 *
 * type A = IsNegative<-5> // true
 * type B = IsNegative<-1.5> // true
 * type C = IsNegative<5> // false
 *
 * // Bigint:
 * type D = IsNegative<-100n> // true
 * type E = IsNegative<100n> // false
 */
export type IsNegative<N extends number | bigint> = IsNever<N> extends true? false : `${N}` extends `-${string}`
  ? true
  : false;
