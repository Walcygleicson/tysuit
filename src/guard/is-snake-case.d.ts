import type { IsNever } from "./is-never";

/**
 * Tests whether a string **`S`** is written in `snake_case` format and returns a boolean literal.
 * 
 * ---
 * @template S The string to analyze.
 * @category *`guard > string`*
 * 
 * @example
 * import type { IsSnakeCase } from "tysuit"
 * 
 * type A = IsSnakeCase<"hello_world"> // true
 * type B = IsSnakeCase<"Hello_World"> // false (Pascal with snake)
 * type C = IsSnakeCase<"hello"> // false (no "_" separator)
 * type D = IsSnakeCase<"HELLO_WORLD"> // false (SCREAMING_SNAKE_CASE)
 */
export type IsSnakeCase<S extends string> = IsNever<S> extends true? false : S extends `${Lowercase<string>}_${Lowercase<string>}`
  ? true
  : false;
