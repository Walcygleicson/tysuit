import type { IsReadonlyArray } from '../.todo/refactor/is-readonly-array';
import type { IsAny } from './guard-basics';

/**
 * Returns a `tuple` or `array` containing the elements of **`T`** except the first element.
 *
 * ---
 * @template T The tuple or array.
 * @category `array`
 *
 * @example
 * import type { ArrayTail } from "tysuit"
 *
 * // 1️⃣ Tuple:
 * type A1 = ArrayTail<readonly [0, 1, 2]> // => readonly [1, 2]
 * type A2 = ArrayTail<[0]> // => [] (0 is ignored as the first element and nothing remains beyond it)
 * type A3 = ArrayTail<[string?, number?]> // => [number?]
 * type A4 = ArrayTail<[0, 1] | ["a", "b"]> // => [1] | ["b"]
 *
 * // 2️⃣ Generic array:
 * type B = ArrayTail<string[]> // => string[]
 *
 * // 3️⃣ Rest element:
 * type C = ArrayTail<[0, ...string[]]> // => string[]
 *
 * // 4️⃣ 'any' and 'never' case:
 * type D1 = ArrayTail<any> // => any[]
 * type D2 = ArrayTail<never> // => never
 */
export type ArrayTail<T extends readonly unknown[]> = IsAny<T> extends true
    ? any[]
    : T extends readonly []
      ? T
      : T extends readonly [any?, ...infer Rest]
        ? IsReadonlyArray<T> extends true
          ? Readonly<Rest>
          : Rest
        : never;