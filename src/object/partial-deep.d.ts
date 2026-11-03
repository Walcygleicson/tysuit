import type { NonRecursive } from '../union';

/**
 * Makes all properties in **`T`** recursively optional.
 *
 * ---
 * @template T The target object.
 * @category *`object`*
 *
 * @example
 * import type { PartialDeep } from "tysuit"
 *
 * // 1️⃣ Common example:
 * type A = PartialDeep<{a: number, b: {x: string}}> // {a?: number, b?: {x?: string}}
 *
 * // 2️⃣ Recursive array:
 * type B = PartialDeep<{a: [{b: number}]}> // {a?: [{b?: number}?]}
 * type C = PartialDeep<[0, [1, 2]]> // [0?, [1?, 2?]?]
 *
 * // 3️⃣ Generic 'object':
 * type D = PartialDeep<object> // object
 *
 * // 4️⃣ 'any' and 'never' cases:
 * type E = PartialDeep<any> // any
 * type F = PartialDeep<never> // never
 */
export type PartialDeep<T> = T extends NonRecursive
  ? T
  : T extends object
    ? { [K in keyof T]?: PartialDeep<T[K]> }
    : T