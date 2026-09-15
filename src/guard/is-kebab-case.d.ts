import type { _ValidateCaseFormatBy} from "../_internal/_validate-case-format-by";

/**
 * Tests whether a string **`S`** is written in `kebab-case` format and returns a boolean literal.
 * 
 * ---
 * @template S The string to analyze.
 * @category *`guard > string`*
 * 
 * @example
 * import type { IsKebabCase } from "tysuit"
 * 
 * type A = IsKebabCase<"hello-world"> // true
 * type B = IsKebabCase<"hello"> // false (no "-" separator)
 * type C = IsKebabCase<"Hello-World"> // false (must be entirely lowercase)
 */
export type IsKebabCase<S extends string> = _ValidateCaseFormatBy<S, "-">