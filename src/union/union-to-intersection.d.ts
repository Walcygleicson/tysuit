import type { IfNever } from "../logic";

/**
 * Converts a union of types into an intersection of types.
 *
 * ---
 * @template U The union of types.
 * @category *`union`*
 *
 * @example
 * import type { UnionToIntersection } from "tysuit"
 *
 * type A = UnionToIntersection<{a: any} | {b?: any}> // {a: any} & {b?: any}
 */
export type UnionToIntersection<U> = IfNever<U, never, (U extends unknown ? (arg: U) => void : never) extends (arg: infer I) => void
  ? I
  : never>