import type { Byte } from "./byte";

type R = Byte & {};
type G = Byte & {};
type B = Byte & {};
type A = (
  | 0    | 0.01 | 0.02 | 0.03 | 0.04 | 0.05 | 0.06 | 0.07 | 0.08 | 0.09
  | 0.1  | 0.11 | 0.12 | 0.13 | 0.14 | 0.15 | 0.16 | 0.17 | 0.18 | 0.19
  | 0.2  | 0.21 | 0.22 | 0.23 | 0.24 | 0.25 | 0.26 | 0.27 | 0.28 | 0.29
  | 0.3  | 0.31 | 0.32 | 0.33 | 0.34 | 0.35 | 0.36 | 0.37 | 0.38 | 0.39
  | 0.4  | 0.41 | 0.42 | 0.43 | 0.44 | 0.45 | 0.46 | 0.47 | 0.48 | 0.49
  | 0.5  | 0.51 | 0.52 | 0.53 | 0.54 | 0.55 | 0.56 | 0.57 | 0.58 | 0.59
  | 0.6  | 0.61 | 0.62 | 0.63 | 0.64 | 0.65 | 0.66 | 0.67 | 0.68 | 0.69
  | 0.7  | 0.71 | 0.72 | 0.73 | 0.74 | 0.75 | 0.76 | 0.77 | 0.78 | 0.79
  | 0.8  | 0.81 | 0.82 | 0.83 | 0.84 | 0.85 | 0.86 | 0.87 | 0.88 | 0.89
  | 0.9  | 0.91 | 0.92 | 0.93 | 0.94 | 0.95 | 0.96 | 0.97 | 0.98 | 0.99
  | 1
) & {};

/**
 * Represents an `RGB` color as a tuple of `3` fixed positions `[R, G, B]`. Each color channel accepts a numeric value from `0` to `255`.
 *
 * ---
 * @category `array > pattern`
 *
 * @example
 * import type { RgbTuple } from "tysuit"
 *
 * // 1️⃣ Default:
 * const a1: RgbTuple = [218, 165, 32] // Valid (mustard yellow)
 * const a2: RgbTuple = [0, 234, 299] // Error: Type '299' cannot be assigned to type 'B'.
 * 
 * // 2️⃣ Excess length:
 * const b: RgbTuple = [255, 255, 0, 22] // Error: ...Source has 4 elements, but target allows only 3.
 * 
 * // 3️⃣ Channel with negative value and float:
 * const c1: RgbTuple = [-1, 34, 5] // Error: Type '-1' cannot be assigned to type 'R'.
 * const c2: RgbTuple = [1.5, 34, 5] // Error: Type '1.5' cannot be assigned to type 'R'.
 */
export type RgbTuple = readonly [R, G, B];

//______________________________ [ RgbaTuple ] ______________________________

/**
 * Represents an `RGBA` color as a tuple of `4` fixed positions `[R, G, B, A]`. The `R, G and B` color channels accept an integer between `0` and `255`, while the `A` channel (alpha), which defines opacity, accepts a float between `0` and `1`.
 *
 * ---
 * @category `array > pattern`
 *
 * @example
 *
 * import type { RgbaTuple } from "tysuit"
 *
 * // 1️⃣ Default:
 * const a: RgbaTuple = [153, 255, 51, 0.5] // Valid (Lime green - 50% opacity)
 * 
 * // 2️⃣ Invalid or missing opacity:
 * const b1: RgbaTuple = [255, 0, 0, 2] // Error: Type '2' cannot be assigned to type 'A'.
 * const b2: RgbaTuple = [0, 12, 255] // Error: ...Source has 3 elements, but target requires 4.
 */
export type RgbaTuple = readonly [R, G, B, A];