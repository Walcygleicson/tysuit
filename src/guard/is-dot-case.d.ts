import type { IfAnyOrNever } from "../logic";

/**
 * Tests whether a string **`S`** is written in `dot.case` format and returns a boolean literal.
 * 
 * ---
 * @template S The string to analyze.
 * @category *`guard > string`*
 * 
 * @example
 * import type { IsDotCase } from "tysuit"
 * 
 * type A = IsDotCase<"hello.world"> // true
 * type B = IsDotCase<"Hello.World"> // false (Pascal with snake)
 * type C = IsDotCase<"hello"> // false (no "." separator)
 * type D = IsDotCase<"HELLO.WORLD"> // false (UPPERCASE with dot)
 */
export type IsDotCase<S extends string> = IfAnyOrNever<S, false, S extends `${Lowercase<string>}.${Lowercase<string>}`
  ? true
  : false>
