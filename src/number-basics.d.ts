//📦 Zero - PositiveInfinity - NegativeInfinity - Infinity

//______________________________ [ Zero ] ______________________________
/**
 * Represents the literal type zero (`0` or `0n`).
 *
 * ---
 * @category `number > pattern > union`
 */
export type Zero = 0 | 0n;


//______________________________ [ PositiveInfinity ] ______________________________
/**
 * Represents the `Infinity` positive type ( > `1e+308` ).
 *
 * ---
 * @category `number > pattern`
 *
 * @example
 * import type { PositiveInfinity } from "tysuit"
 *
 * // 1️⃣ Valid:
 * const a: PositiveInfinity = 1e399 // Infinity
 * 
 * // 2️⃣ Invalid:
 * const b1: PositiveInfinity = 1e200 // Error: type '1e+200' cannot be assigned to type 'Infinity'.
 * const b2: PositiveInfinity = -1e999 // Error: type '-1e+999' cannot be assigned to type 'Infinity'.
 */
export type PositiveInfinity = 1e999;

//______________________________ [ NegativeInfinity ] ______________________________
/**
 * Represents the `-Infinity` type ( < `-1e+308` ).
 *
 * ---
 * @category `number > pattern`
 *
 * @example
 * import type { NegativeInfinity } from "tysuit"
 *
 * // 1️⃣ Valid:
 * const a: NegativeInfinity = -1e999 // -Infinity
 * 
 * // 2️⃣ Invalid:
 * const b1: NegativeInfinity = -1e200 // Error: type '-1e+200' cannot be assigned to type '-Infinity'.
 * const b2: NegativeInfinity = 1e999 // Error: type '1e+999' cannot be assigned to type '-Infinity'.
 */
export type NegativeInfinity = -1e999;

//______________________________ [ Ifinity ] ______________________________
/**
 * Represents the `Infinity` and `-Infinity` type ( > `1e+308` or < `-1e+308` )`.
 *
 * ---
 * @category `number > pattern > union`
 *
 * @example
 * import type { Infinity } from "tysuit"
 *
 * // 1️⃣ Valid:
 * const a1: Infinity = 1e999 // Infinity
 * const a2: Infinity = -1e999 // -Infinity
 * 
 * // 2️⃣ Ivalid:
 * const b: Infinity = 1e234 // Error: type '1e+234' cannot be assigned to type '-Infinity'.
 */
export type Infinity = PositiveInfinity | NegativeInfinity;
