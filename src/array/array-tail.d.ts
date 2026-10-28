import type { IsReadonlyArray, IsAny } from '../guard';

/**
 * Returns a tuple or array containing the elements of **`T`** except the first element.
 *
 * ---
 * @template T Array or tuple
 * @category *`array`*
 *
 * @example
 * import type { ArrayTail } from "tysuit"
 *
 * // 1️⃣ Fixed tuple:
 * type A = ArrayTail<readonly [0, 1, 2, 3]> // readonly [1, 2, 3]
 *
 * // 2️⃣ Rest elements:
 * type B = ArrayTail<[0, 1, ...string[]]> // [1, ...string[]]
 *
 * // 3️⃣ Generic array:
 * type C = ArrayTail<string[]> // string[]
 *
 * // 4️⃣ Results in an empty tuple:
 * type D = ArrayTail<["foo"]> // []
 * type E = ArrayTail<[]> // []
 */
export type ArrayTail<T extends readonly unknown[]> =
  IsAny<T> extends true
    ? any[]
    : T extends readonly []
      ? T
      : T extends readonly [any?, ...infer Rest]
        ? IsReadonlyArray<T> extends true
          ? Readonly<Rest>
          : Rest
        : never;