import type { IsAny } from "../guard";
import type { StringToNumber } from "../string";

/**
 * Returns the integer part of a numeric literal **`N`** if it has a floating point, otherwise just returns it.
 * 
 * ---
 * @template N The target number.
 * @category *`number`*
 * 
 * @example
 * import type { IntPart } from "tysuit"
 * 
 * type A = IntPart<1.5> // 1
 * type B = IntPart<-10.5> // -10
 * type C = IntPart<10> // 10
 * type D = IntPart<number> // number
 */
type IntPart<N extends number> = IsAny<N> extends true? never : `${N}` extends `${infer I}.${string}` ? StringToNumber<I> : N;
