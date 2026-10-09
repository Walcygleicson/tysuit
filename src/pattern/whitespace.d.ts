/**
 * Union of all code points recognized as `whitespace` (ECMA-262 §12.2)
 * and `Line Terminators` (ECMA-262 §12.3). Together, these are the
 * characters matched by the `\s` class in regular expressions.
 *
 * * Note: this type follows the ECMAScript definition, which is not
 * identical to the Unicode `White_Space` property (e.g., U+0085 NEL
 * is excluded).
 *
 * ---
 * @see {@link https://tc39.es/ecma262/#sec-white-space | ECMA-262 White Space}
 * @see {@link https://tc39.es/ecma262/#sec-line-terminators | ECMA-262 Line Terminators}
 * @see {@link https://tc39.es/ecma262/#sec-characterclassescape | ECMA-262 CharacterClassEscape}
 * @see {@link https://www.unicode.org/reports/tr44/#White_Space | Unicode White_Space Property}
 *
 * @category *`pattern > string`*
 * @example
 * import type { Whitespace } from "tysuit"
 *
 * const a: Whitespace = " " // ✅ Space
 * const b: Whitespace = "\t" // ✅ Tab
 * const c: Whitespace = "\n" // ✅ Line feed
 * const d: Whitespace = "a" // ❌ The type 'a' cannot be assigned to the type 'Whitespace'.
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
