import type { ArrayHead } from './array-head';
import type { AnyFunction } from './function-basics';

/**
 * Returns the type of the first parameter of a function. For overloaded functions, only the last signature is considered.
 *
 * ---
 * @template F The target function.
 * @category `function`
 *
 * @example
 * import type { FirstParameter } from "tysuit"
 *
 * // 1️⃣ Common case:
 * type A1 = FirstParameter<(a: string, b: number) => void> // => string
 * type A2 = FirstParameter<(a?: string) => void> // => string | undefined
 *
 * // 2️⃣ No parameters:
 * type B = FirstParameter<() => void> // => never
 *
 * // 3️⃣ Rest parameter:
 * type C = FirstParameter<(...args: number[]) => void> // => number
 *
 * // 4️⃣ Generic parameter:
 * type D1 = FirstParameter<<T>(a: T) => void> // => unknown
 * type D2 = FirstParameter<<T extends string>(a: T) => void> // => string
 *
 * // 5️⃣ 'any' case:
 * type E = FirstParameter<any> // => unknown
 */
export type FirstParameter<F extends AnyFunction> = F extends (...args: infer P) => any
      ? ArrayHead<P>
      : never;
