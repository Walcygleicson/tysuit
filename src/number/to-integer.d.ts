import type { IsAny } from "../guard";
import type { StringToNumber } from "../string";

/**
* @private
* 🔒 internal-helper
*
* ---
* Extrai a parte inteira de um número.
*/
type _ExtractIntPart<N extends number> = `${N}` extends `${infer I}.${string}` ? StringToNumber<I> : N;

/**
 * Returns a numeric literal **`N`** converted to an integer.
 * 
 * ---
 * @template N The target number.
 * @category *`number`*
 * 
 * @example
 * import type { ToInteger } from "tysuit"
 * 
 * type A = ToInteger<1.5> // 1
 * type B = ToInteger<-10.5> // -10
 * type C = ToInteger<10> // 10
 * type D = ToInteger<number> // number
 */
type ToInteger<N extends number> = IsAny<N> extends true? never : _ExtractIntPart<N>