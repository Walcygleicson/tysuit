
//______________________________ [ IsNever ] ______________________________
/**
 * Returns `true` if **`T`** is exactly equal to `never`, otherwise `false`.
 *
 * ---
 * @template T The type to test.
 * @category `guard`
 *
 * @example
 * import type { IsNever } from "tysuit"
 *
 * // 1️⃣ Default:
 * type A = IsNever<never> // => true
 * type B = IsNever<any> // => false
 * type C = IsNever<unknown> // => false
 * type D = IsNever<never[]> // => false
 */
export type IsNever<T> = [T] extends [never] ? true : false;

//______________________________ [ IsAny ] ______________________________
/**
 * Returns `true` if **`T`** is exactly equal to `any`, otherwise `false`.
 *
 * ---
 * @template T The type to test.
 * @category `guard`
 *
 * @example
 * import type { IsAny } from "tysuit"
 *
 * // 1️⃣ Default:
 * type A = IsAny<any> // => true
 * type B = IsAny<never> // => false
 * type C = IsAny<unknown> // => false
 * type D = IsAny<any[]> // => false
 */
export type IsAny<T> = 0 extends 1 & T ? true : false;

//______________________________ [ IsEitherNever ] ______________________________
/**
 * Returns `true` if **`A`** or **`B`** is equal to `never`.
 *
 * ---
 * @template A First type for comparison.
 * @template B Second type for comparison.
 * @category `guard > universal`
 *
 * @example
 * import type { IsEitherNever } from "tysuit"
 *
 * // 1️⃣ Basic example:
 * type A1 = IsEitherNever<any, string> // => false
 * type A2 = IsEitherNever<never, any> // => true
 * type A3 = IsEitherNever<never, never> // => true
 */
export type IsEitherNever<A, B> = [A] extends [never]
  ? true
  : [B] extends [never]
    ? true
    : false;