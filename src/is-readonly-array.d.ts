import type { UnknownArray } from './array-basics';

/**
 * Returns `true` when **`T`** is an `array` or `tuple` marked as `readonly`, otherwise `false`.
 *
 * ---
 * @template T The target array or tuple.
 * @category `array > guard`
 *
 * @example
 * import type { IsReadonlyArray } from "tysuit"
 *
 * // 1️⃣ Default:
 * type A1 = IsReadonlyArray<readonly [0, 1]> // => true
 * type A2 = IsReadonlyArray<[0, 1]> // => false
 *
 * // 2️⃣ Union of arrays case:
 * type B1 = IsReadonlyArray<readonly string[] | readonly [0, 1]> // => true
 * type B2 = IsReadonlyArray<readonly string[] | [0, 1]> // => boolean (only one of the union members is a readonly array)
 *
 * // 3️⃣ 'any' and 'never' case:
 * type C1 = IsReadonlyArray<any> // => boolean
 * type C2 = IsReadonlyArray<never> // => never
 */
export type IsReadonlyArray<T extends UnknownArray> = T extends unknown[]
  ? false
  : true;