import type { IsNever } from "../guard";
import type { UnionToIntersection } from "./union-to-intersection";

/**
 * Extracts the last member of a union according to the compiler's overload order.
 *
 * * Note: The order of members is not guaranteed and may change between TS versions.
 *
 * ---
 * @template U The union of types.
 * @category *`union`*
 *
 * @example
 * import type { LastMember } from "tysuit"
 *
 * type A = LastMember<0 | 1 | 2 | 3 | 4> // 4
 * type B = LastMember<"a" | "b"> // "b"
 *
 * // 'boolean' case:
 * type C = LastMember<boolean> // true ('boolean' is internally treated as false | true)
 *
 * // ⚠️ Example of non-guaranteed order:
 * type D = LastMember<number | string> // number (depending on the TS version, the union may be internally reorganized to string | number)
 */
export type LastMember<U> =
  IsNever<U> extends true
    ? never
    : UnionToIntersection<U extends unknown ? () => U : never> extends () => infer R
      ? R
      : never;