/**
 * Represents the printable **`ASCII`** punctuation characters — that is, the non-alphanumeric and non-whitespace symbols present in the standard **`ASCII`** table (range from `!` to `~`).
 * 
 * ---
 * @category `string > union`
 */
export type AsciiPunctuation =
  | "!" | "\"" | "#" | "$" | "%" | "&" | "'" | "(" | ")"
  | "*" | "+" | "," | "-" | "." | "/"
  | ":" | ";" | "<" | "=" | ">" | "?"
  | "@" | "[" | "\\" | "]" | "^" | "_" | "`"
  | "{" | "|" | "}" | "~";

/**
 * Represents the lowercase letters of the basic Latin alphabet (`a`–`z`).
 * 
 * ---
 * @category `string > union`
 */
export type LowercaseLetter =
  | "a" | "b" | "c" | "d" | "e" | "f" | "g"
  | "h" | "i" | "j" | "k" | "l" | "m"
  | "n" | "o" | "p" | "q" | "r" | "s" | "t"
  | "u" | "v" | "w" | "x" | "y" | "z";

/**
 * Represents the uppercase letters of the basic Latin alphabet (`A`–`Z`).
 * 
 * ---
 * @category `string > union`
 */
export type UppercaseLetter =
  | "A" | "B" | "C" | "D" | "E" | "F" | "G"
  | "H" | "I" | "J" | "K" | "L" | "M"
  | "N" | "O" | "P" | "Q" | "R" | "S" | "T"
  | "U" | "V" | "W" | "X" | "Y" | "Z";

/**
 * Represents the uppercase and lowercase letters of the basic Latin alphabet (`A`–`Z` and `a`–`z`).
 * 
 * ---
 * @category `string > union`
 */
export type Letter = UppercaseLetter | LowercaseLetter

/**
 * Represents a digit as a string character (`0`–`9`).
 * 
 * ---
 * @category `string > union`
 */
export type DigitCharacter =
  | "0" | "1" | "2" | "3" | "4"
  | "5" | "6" | "7" | "8" | "9";

/**
 * Represents any alphanumeric character — this includes letters (`A`–`Z` and `a`–`z`) and digits (`0`–`9`).
 * 
 * ---
 * @category `string > union`
 */
export type Alphanumeric = Letter | DigitCharacter;