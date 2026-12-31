/**
 * Converts a union of types into an intersection of types.
 *
 * ---
 * @template U The union of types.
 * @category `union`
 *
 * @example
 * import type { UnionToIntersection } from "tysuit"
 * 
 * // 1️⃣ Default:
 * type A = UnionToIntersection<{a: any} | {b?: any}> // => {a: any} & {b?: any}
 * 
 * // 2️⃣ Irreconcilable members result in 'never':
 * type B1 = UnionToIntersection<string | number> // => never (no value is both)
 * type B2 = UnionToIntersection<boolean> // => never ('true & false')
 * type B3 = UnionToIntersection<{ a: 1 } | { a: 2 }> // => never
 */
export type UnionToIntersection<U> = [U] extends [never]? never : (U extends unknown ? (arg: U) => void : never) extends (arg: infer I) => void
  ? I
  : never