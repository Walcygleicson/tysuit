import type { Byte } from "../union";

/** @private red. */
type R = Byte & {}
/** @private green. */
type G = Byte & {}
/** @private blue. */
type B = Byte & {}

/**
 * Represents an `RGB` color as a tuple of 3 fixed positions `[R, G, B]`. Each color channel accepts a numeric value from 0 to 255.
 * 
 * ---
 * @category *`pattern > array`*
 * 
 * @example
 * import type { RGBTuple } from "tybox";
 * 
 * const a: RGBTuple = [218, 165, 32] // ✅ Mustard yellow.
 * 
 * const b: RGBTuple = [0, 234, 299] // ❌ Type '299' cannot be assigned to type 'B'. ts(2322)
 * 
 * const c: RGBTuple = [255, 255, 0, 22] // ❌ ...Source has 4 elements, but target allows only 3. ts(2322)
 */

export type RGBTuple = readonly [R, G, B]