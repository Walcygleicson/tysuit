import type { R, G, B, A } from '../_internal/_index';

/**
 * Represents an `RGBA` color as a tuple of 4 fixed positions `[R, G, B, A]`. Unlike the **`RGBTuple`** type, this one includes the alpha channel `A` which defines opacity. Each color channel accepts an integer value between `0` and `255`, while the alpha channel accepts a float multiple of `0.1` between `0` and `1`.
 *
 * ---
 * @category *`pattern > array`*
 *
 * @example
 *
 * import type { RGBATuple } from "tynest"
 *
 * const a: RGBATuple = [153, 255, 51, 0.5] // ✅ Lime green with 50% opacity.
 * const b: RGBATuple = [0, 12, 255, 56] // ❌ Type '56' cannot be assigned to type 'A'. ts(2322)
 * const c: RGBATuple = [255, 0, 0] // ❌ ...Source has 3 elements, but target requires 4. ts(2322)
 */
export type RGBATuple = readonly [R, G, B, A];
