/**
 * Returns `true` if **`A`** or **`B`** is equal to `never`.
 *
 * ---
 * @template A First type for comparison.
 * @template B Second type for comparison.
 * @category *`guard > universal`*
 *
 * @example
 * import type { IsEitherNever } from "tysuit"
 *
 * // 1️⃣ Basic example:
 * type A = IsEitherNever<any, string> // false
 * type B = IsEitherNever<never, any> // true
 * type C = IsEitherNever<never, never> // true
 */
export type IsEitherNever<A, B> = [A] extends [never]
  ? true
  : [B] extends [never]
    ? true
    : false;
