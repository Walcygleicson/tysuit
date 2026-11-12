import type { ArrayHead } from '../array';
import type { AnyFunction } from '../pattern/any-function';

/**
 * Returns the type of the first parameter of a function. For overloaded functions, only the last signature is considered.
 *
 * ---
 * @template F The target function.
 * @category *`function`*
 *
 * @example
 * import type { FirstParameter } from "tysuit"
 *
 * // 1️⃣ Common case:
 * type A = FirstParameter<(a: string, b: number) => void> // string
 * type B = FirstParameter<(a?: string) => void> // string | undefined
 *
 * // 2️⃣ No parameters:
 * type C = FirstParameter<() => void> // never
 *
 * // 3️⃣ Rest parameter:
 * type D = FirstParameter<(...args: number[]) => void> // number
 *
 * // 4️⃣ Generic parameter:
 * type E = FirstParameter<<T>(a: T) => void> // unknown
 * type F = FirstParameter<<T extends string>(a: T) => void> // string
 *
 * // 5️⃣ 'any' case:
 * type G = FirstParameter<any> // unknown
 */
export type FirstParameter<F extends AnyFunction> = F extends (...args: infer P) => any
      ? ArrayHead<P>
      : never;
