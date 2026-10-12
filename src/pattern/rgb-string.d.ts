import type { IsRGBString } from '../guard';
import type { IfAny } from '../logic';
import type { DigitRange } from './digit-range';

type _RGBChannel = 
  | `${DigitRange}`
  | `${Exclude<DigitRange, 0>}${bigint}`

type _RGBString = `${_RGBChannel};${_RGBChannel};${_RGBChannel}` & {}

/**@private Define o formato da string RGB */
type _RGBStringPattern<S extends string> = string extends S
  ? _RGBString
  : IsRGBString<S> extends true
    ? S
    : never


/**
 * Constrains a string to a valid `"R;G;B"` format; otherwise, `never`.
 * If **`S`** is omitted or `string`, constrains only to a simple pattern
 * without deep channel validation (`0-255`).
 *
 * ---
 * @template S The target string.
 * @category *`pattern > string`*
 *
 * @example
 * import type { RGBString } from "tysuit"
 *
 * // With parameter:
 * type A = RGBString<"50;205;50"> // "50;205;50"
 * type B = RGBString<"50;266;50"> // never (The B channel is out of the [0-255] range)
 *
 * // Without parameter or string:
 * const a: RGBString = "50;0;255" // ✅
 * const b: RGBString = "50; 0; 255" // ❌ Type '50; 0; 255' is not assignable to type '_RGBString'.
 */
export type RGBString<S extends string = string> = IfAny<S, never, _RGBStringPattern<S>>
