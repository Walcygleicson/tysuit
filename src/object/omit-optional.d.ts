import type { IsAny } from "../guard";

/**
 * Omits all optional properties of **`T`**.
 *
 * ---
 * @template T The type for filtering.
 * @category *`object`*
 *
 * @example
 * import type { OmitOptional } from "tysuit"
 *
 * // 1️⃣ Common example:
 * type A = OmitOptional<{a: number, b: string, c?: boolean}> // {a: number, b: string}
 *
 * // 2️⃣ All properties optional:
 * type B = OmitOptional<{a?: number, b?: string, c?: boolean}> // {}
 *
 * // 3️⃣ 'any' case:
 * type C = OmitOptional<any> // any
 */
export type OmitOptional<T> = IsAny<T> extends true
  ? any
  : T extends unknown
    ? [keyof T] extends [never]
      ? T
      : {
          [K in keyof T as Pick<T, K> extends Required<Pick<T, K>> ? K : never]: T[K];
        }
    : never;