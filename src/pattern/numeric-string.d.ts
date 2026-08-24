/**
 * Represents any string that corresponds to a valid number in JavaScript. It supports numerical representations such as:
 * * Hexadecimal (0x1),
 * * Binary (0b1)
 * * Octal (001)
 * * Scientific Notation (0e+1), among others.
 * 
 * ---
 * @category *`(string, number)`*
 * @example
 * import type { NumericString } from "tybox"
 *
 * const a: NumericString = "50" // ✅ Compiles without errors.
 * const b: NumericString = "50xoxo" // ❌ "Type '50xoxo' cannot be assigned to type 'NumericString'. ts(2322)"
 * const c: NumericString = "0x1" // ✅ 1 in hexadecimal.
 */
export type NumericString = `${number}` & {};
