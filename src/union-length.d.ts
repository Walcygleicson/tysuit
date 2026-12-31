import type { UnionToTuple } from "./union-to-tuple";

/**
 * Returns the number of members of a union of types.
 *
 * ---
 * @template U The union of types.
 * @category `union > number`
 *
 * @example
 * import type { UnionLength } from "tysuit"
 *
 * // 1️⃣ Default:
 * type A1 = UnionLength<0 | 1 | 2> // => 3
 * type A2 = UnionLength<"hello"> // => 1
 * type A3 = UnionLength<any> // => 1
 *
 * // 2️⃣ Empty union:
 * type B = UnionLength<never> // => 0
 *
 * // 3️⃣ 'boolean' case:
 * type C = UnionLength<boolean> // => 2 ('false | true')
 *
 * // 4️⃣ Member collapse:
 * type D = UnionLength<1 | string | number> // => 2 (collapses to 'string | number')
 */
export type UnionLength<U> = UnionToTuple<U> extends infer R extends readonly unknown[]
    ? R['length']
    : never