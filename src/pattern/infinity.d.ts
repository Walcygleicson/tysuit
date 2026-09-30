/**
 * Represents the numeric literal `Infinity` positive `( > 1e+308 )`.
 *
 * ---
 * @category *`pattern > number`*
 * 
 * @example
 * import type { PositiveInfinity } from "tysuit"
 * 
 * const a: PositiveInfinity = 1e399 // ✅ Infinity
 * // Finite number:
 * const b: PositiveInfinity = 1e200 // ❌ Type '1e+200' cannot be assigned to type 'Infinity'. ts(2322)
 * // Negative infinity:
 * const c: PositiveInfinity = -1e999 // ❌ Type '-1e+999' cannot be assigned to type 'Infinity'. ts(2322)
 */
export type PositiveInfinity = 1e999;

/**
 * Represents the numeric literal `-Infinity ( < -1e+308 )`.
 *
 * ---
 * @category *`pattern > number`*
 * 
 * @example
 * import type { NegativeInfinity } from "tysuit"
 * 
 * const a: NegativeInfinity = -1e999 // ✅ -Infinity
 * // Finite number:
 * const b: NegativeInfinity = -1e200 // ❌ Type '-1e+200' cannot be assigned to type '-Infinity'. ts(2322)
 * // Positive infinity:
 * const c: NegativeInfinity = 1e999 // ❌ Type '1e+999' cannot be assigned to type '-Infinity'. ts(2322)
 */
export type NegativeInfinity = -1e999;

/**
 * Represents the numeric literal `Infinity ( > 1e+308 )` and `-Infinity ( < -1e+308 )`.
 * 
 * ---
 * @category *`pattern > number`*
 * 
 * @example
 * import type { Infinity } from "tysuit"
 * 
 * const a: Infinity = 1e999 // ✅ Infinity
 * const b: Infinity = -1e999 // ✅ -Infinity
 * // Finite number:
 * const c: Infinity = 1e234 // ❌ Type '1e+234' cannot be assigned to type '-Infinity'. ts(2322)
 */
export type Infinity = PositiveInfinity | NegativeInfinity;
