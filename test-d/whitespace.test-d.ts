import type { Whitespace } from '../index'

//#region 🧪 Valido:

const _1 = ' ' // SPACE
const _2 = '\t' // CHARACTER TABULATION
const _3 = '\n' // LINE FEED
const _4 = '\r' // CARRIAGE RETURN
const _5 = '\f' // FORM FEED
const _6 = '\v' // LINE TABULATION
const _7 = '\u00A0' // NO-BREAK SPACE
const _8 = '\u1680' // OGHAM SPACE MARK
const _9 = '\u2000' // EN QUAD
const _10 = '\u2001' // EM QUAD
const _11 = '\u2002' // EN SPACE
const _12 = '\u2003' // EM SPACE
const _13 = '\u2004' // THREE-PER-EM SPACE
const _14 = '\u2005' // FOUR-PER-EM SPACE
const _15 = '\u2006' // SIX-PER-EM SPACE
const _16 = '\u2007' // FIGURE SPACE
const _17 = '\u2008' // PUNCTUATION SPACE
const _18 = '\u2009' // THIN SPACE
const _19 = '\u200A' // HAIR SPACE
const _20 = '\u2028' // LINE SEPARATOR
const _21 = '\u2029' // PARAGRAPH SEPARATOR
const _22 = '\u202F' // NARROW NO-BREAK SPACE
const _23 = '\u205F' // MEDIUM MATHEMATICAL SPACE
const _24 = '\u3000' // IDEOGRAPHIC SPACE
const _25 = '\uFEFF'; // ZERO WIDTH NO-BREAK SPACE

//#region 🧪 invalid:
//@ts-expect-error
const _01: Whitespace = ""
//@ts-expect-error
const _02: Whitespace = "a"
//@ts-expect-error
const _03 :Whitespace = "."