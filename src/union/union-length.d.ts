import type { UnionToTuple } from "./union-to-tuple";

/**
 * Returns the number of members of a union of types.
 *
 * ---
 * @template T The union of types.
 * @category *`union > number`*
 *
 * @example
 * import type { UnionLength } from "tysuit"
 *
 * // 1️⃣
 * type A = UnionLength<0 | 1 | 2> // 3
 * type B = UnionLength<"hello"> // 1
 * type C = UnionLength<any> // 1
 *
 * // 2️⃣ Empty union:
 * type D = UnionLength<never> // 0
 *
 * // 3️⃣ boolean case:
 * type E = UnionLength<boolean> // 2 (false | true)
 *
 * // 4️⃣ Member collapse:
 * type F = UnionLength<1 | string | number> // 2 (collapses to 'string | number')
 */
export type UnionLength<T> = UnionToTuple<T> extends infer R extends readonly unknown[]
    ? R['length']
    : never