import type { UnionToIntersection } from "./union-to-intersection";

/**
 * Extracts the last member of a union according to the compiler's overload order.
 *
 * * ℹ️ The order of union members in TypeScript is a compiler implementation detail, not a guaranteed property of the language:
 * * [🔗 TypeScript #31283](https://github.com/microsoft/TypeScript/issues/31283),
 * * [🔗 TypeScript #17944](https://github.com/microsoft/TypeScript/issues/17944),
 * * [🔗 TypeScript #13298](https://github.com/microsoft/TypeScript/issues/13298)
 *
 * ---
 * @template U The union of types.
 * @category `union`
 *
 * @example
 * import type { LastMember } from "tysuit"
 *
 * // 1️⃣ Default:
 * type A1 = LastMember<0 | 1 > // => 1
 * type A2 = LastMember<{a: number} | {b: string}> // => {b: string}
 *
 * // 2️⃣ Boolean case:
 * type B = LastMember<boolean> // => true ('boolean' is internally treated as 'false | true')
 *
 * // 3️⃣ Example of non-guaranteed order:
 * type C = LastMember<number | string> // => number (depending on the TS version, the union may be internally reorganized to 'string | number')
 */
export type LastMember<U> = [U] extends [never]
    ? never
    : UnionToIntersection<U extends unknown ? () => U : never> extends () => infer R
      ? R
      : never;