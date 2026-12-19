/**
 * Requires **`T`** to have at least one of its properties present when all of them are optional.
 *
 * ---
 * @template T The target object.
 * @category `object > pattern`
 *
 * @example
 * import type { NonEmpty } from "tysuit"
 *
 * type T = {a?: number, b?: string, c?: boolean};
 *
 * // 1️⃣ Default:
 * const a1: NonEmpty<T> = {c: true} // Valid
 * const a2: NonEmpty<T> = {} // Error: Type '{}' is not assignable to type 'NonEmpty<T>'.
 *
 * // 2️⃣ Empty object:
 * type B = NonEmpty<{}> // => never
 *
 * // 3️⃣ 'any' and 'never' case:
 * type C1 = NonEmpty<any> // => any
 * type C2 = NonEmpty<never> // => never
 */
export type NonEmpty<T extends object> = T extends unknown
  ? {} extends T
    ? { [K in keyof T]-?: T & Required<Pick<T, K>> }[keyof T]
    : T
  : never;
