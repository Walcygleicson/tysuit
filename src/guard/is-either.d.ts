import type { IsEqual } from "./is-equal";

/**
 * Returns `true` if **`T`** is strictly equal to **`A`** or **`B`**, otherwise `false`.
 *
 * ---
 * @template T The type for comparison.
 * @template A First type to be compared with **`T`**.
 * @template B Second type to be compared with **`T`**.
 * @category *`guard > universal`*
 *
 * @example
 * import type { IsEither } from "tysuit"
 *
 * // 1️⃣ Basic example:
 * type A = IsEither<string, number, boolean> // false
 * type B = IsEither<string, number, string> // true
 * type C = IsEither<any, number, string> // false
 *
 * // 2️⃣ Generic string against string literal:
 * type D = IsEither<string, number, "hello"> // false ('string' is not strictly equal to "hello")
 *
 * // 3️⃣ Union type:
 * type E = IsEither<(string | number), string, number> // false ('string' and 'number' are not strictly equal to the union 'string | number')
 * type F = IsEither<(string | number), number, (string | number)> // true
 */
export type IsEither<T, A, B> = IsEqual<T, A> extends true
? true : IsEqual<T, B>