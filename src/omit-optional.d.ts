/**
 * Omits all optional properties of **`T`**.
 *
 * ---
 * @template T The type for filtering.
 * @category `object`
 *
 * @example
 * import type { OmitOptional } from "tysuit"
 *
 * // 1️⃣ Common example:
 * type A = OmitOptional<{ a: number, b: string, c?: boolean }> //=> { a: number, b: string }
 *
 * // 2️⃣ All properties optional:
 * type B = OmitOptional<{ a?: number, b?: string, c?: boolean }> //=> {}
 *
 * // 3️⃣ 'any' case:
 * type C = OmitOptional<any> //=> any
 *
 * // 4️⃣ Arrays and tuples are returned unchanged:
 * type D = OmitOptional<[0, 1?]> //=> [0, 1?]
 */
export type OmitOptional<T extends object> = unknown extends T
  ? T
  : T extends readonly unknown[]
    ? T
    : [keyof T] extends [never]
      ? T
      : { [K in keyof T as Pick<T, K> extends Required<Pick<T, K>> ? K : never]: T[K] };