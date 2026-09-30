import type { IfAnyOrNever } from "../logic";

/**
* @private
* 🔒 internal-helper
*
* ---
* Extrai a parte fracionária do número.
*/
type _ExtractFracPart<N extends number> = `${N}` extends `${string}.${infer F}`
  ? F
  : number extends N
    ? string
    : '0';
/**
 * Returns the fractional part of a numeric literal **`N`**. For integers, the return will always be `"0"`.
 * 
 * ---
 * @note The fractional part is always represented as a **string literal** even if the input is a **numeric literal**, in order to ensure consistency in the output type and allow inspection of fractional digits without implicit conversion to `number`.
 * 
 * ---
 * @template N The number to extract from.
 * @category *`number`*
 * 
 * @example
 * import type { Fractional } from "tysuit"
 * 
 * type A = Fractional<1.5> // "5"
 * type B = Fractional<1.001> // "001"
 * type C = Fractional<123> // "0" (no fractional part)
 * type D = Fractional<number> // string
 */
export type Fractional<N extends number> = IfAnyOrNever<N, never, _ExtractFracPart<N>>