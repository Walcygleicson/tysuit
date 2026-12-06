/**
 * Union of all code points recognized as [whitespace](https://tc39.es/ecma262/#sec-white-space)
 * and [Line Terminators](https://tc39.es/ecma262/#sec-line-terminators). Together, these are the
 * characters matched by the [\s class](https://tc39.es/ecma262/#sec-characterclassescape) in regular expressions.
 *
 * * ℹ️ This type follows the ECMAScript definition, which is not
 * identical to the Unicode [White_Space property](https://www.unicode.org/reports/tr44/#White_Space) (e.g., U+0085 NEL
 * is excluded).
 *
 * ---
 * @category `string > pattern > union`
 * @example
 * import type { Whitespace } from "tysuit"
 *
 * // 1️⃣ Valid:
 * const a1: Whitespace = " " // Space
 * const a2: Whitespace = "\t" // Tab
 * const a3: Whitespace = "\n" // Line feed
 * 
 * // 2️⃣ Invalid:
 * const b: Whitespace = "a" // Error: type 'a' cannot be assigned to the type 'Whitespace'.
 */
export type Whitespace =
  | ' ' // SPACE
  | '\t' // CHARACTER TABULATION
  | '\n' // LINE FEED
  | '\r' // CARRIAGE RETURN
  | '\f' // FORM FEED
  | '\v' // LINE TABULATION
  | '\u00A0' // NO-BREAK SPACE
  | '\u1680' // OGHAM SPACE MARK
  | '\u2000' // EN QUAD
  | '\u2001' // EM QUAD
  | '\u2002' // EN SPACE
  | '\u2003' // EM SPACE
  | '\u2004' // THREE-PER-EM SPACE
  | '\u2005' // FOUR-PER-EM SPACE
  | '\u2006' // SIX-PER-EM SPACE
  | '\u2007' // FIGURE SPACE
  | '\u2008' // PUNCTUATION SPACE
  | '\u2009' // THIN SPACE
  | '\u200A' // HAIR SPACE
  | '\u2028' // LINE SEPARATOR
  | '\u2029' // PARAGRAPH SEPARATOR
  | '\u202F' // NARROW NO-BREAK SPACE
  | '\u205F' // MEDIUM MATHEMATICAL SPACE
  | '\u3000' // IDEOGRAPHIC SPACE
  | '\uFEFF'; // ZERO WIDTH NO-BREAK SPACE
