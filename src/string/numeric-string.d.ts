/**
 * It is any string that represents a valid number in JavaScript.
 *
 * ---
 * @category *`(string, number)`*
 * @example
 * import type { NumericString } from "tybox"
 *
 * const a: NumericString = "50" // ✅ Compiles without errors.
 * const b: NumericString = "50xoxo" // ❌ "Type '50xoxo' cannot be assigned to type 'NumericString'. ts(2322)"
 * const c: NumericString = "0x1" // ✅ 1 in binary.
 */
export type NumericString = `${number}` & {};
