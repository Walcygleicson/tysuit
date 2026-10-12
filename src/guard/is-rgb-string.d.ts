import type { IfNever } from "../logic";
import type { Byte } from "../union";

type _ValidateRGBString<S> = 
    S extends `${infer Red extends number};${infer Green extends number};${infer Blue extends number}`
    ? Red | Green | Blue extends Byte? true : false
    : false


/**
 * Returns `true` if the string **`S`** is a valid representation of a color in the `"R;G;B"` format, otherwise `false`.
 *
 * ---
 * @template S The string to test.
 * @category *`guard > string`*
 *
 * @example
 * import type { IsRGBString } from "tysuit"
 *
 * type A = IsRGBString<"50;205;50"> // true (lime green)
 * type B = IsRGBString<"50;23;288"> // false (B value is out of range [0 - 255])
 * type C = IsRGBString<"0; 205; 12"> // false (spaces are not allowed)
 */
export type IsRGBString<S extends string> = IfNever<S, false, [_ValidateRGBString<S>] extends [true]? true : false>