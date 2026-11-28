import type { UnknownArray } from "./array-basics";

/**
 * Returns the first element of a `tuple` or `array`.
 *
 * ---
 * @template T The target tuple or array.
 * @category *`array`*
 *
 * @example
 * import type { ArrayHead } from "tysuit"
 *
 * // 1️⃣ Fixed tuple:
 * type A = ArrayHead<[0, 1, 2]> //=> 0
 *
 * // 2️⃣ Generic array:
 * type B = ArrayHead<string[]> //=> string
 *
 * // 3️⃣ Optional element:
 * type C = ArrayHead<[string?, number?]> //=> string | undefined
 *
 * // 4️⃣ Left rest:
 * type D = ArrayHead<[...string, 5]> //=> string | 5
 * // See:
 * const d1: [...string, 5] = [5] // ✅ (first element 5)
 * const d2: [...string, 5] = ["foo", "bar", 5] // ✅ (first element "foo" => 'string')
 */
export type ArrayHead<T extends UnknownArray> = T extends readonly []
  ? never
  : T[0];
