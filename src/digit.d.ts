/**
 * Union of numeric literals that represent a decimal digit `(0–9)`.
 *
 * ---
 * @category `number > union > pattern`
 *
 * @example
 * import type { Digit } from "tysuit"
 *
 * // 1️⃣ Valid:
 * const a1: Digit = 0
 * const a2: Digit = 5
 * const a3: Digit = 9
 *
 * // 2️⃣ Invalid:
 * const b1: Digit = -1
 * const b2: Digit = 1.5
 * const b3: Digit = 10
 */
export type Digit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
