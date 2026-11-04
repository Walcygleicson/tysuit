import type { IsAny, IsEqual } from "../guard";

/**
 * Omits all `readonly` properties from **`T`**.
 *
 * ---
 * @template T The base type to be filtered.
 * @category *`object`*
 *
 * @example
 * import type { OmitReadonly } from "tysuit"
 *
 * // 1️⃣ Common example:
 * type A = OmitReadonly<{readonly a: any, b?: string, c: number}> // {b?: string, c: number}
 *
 * // 2️⃣ All properties readonly:
 * type B = OmitReadonly<{ readonly a: string,  readonly b: number}> // {}
 *
 * // 3️⃣ 'any' case:
 * type C = OmitReadonly<any> // any
 */
export type OmitReadonly<T> = IsAny<T> extends true
  ? any
  : T extends unknown
    ? [keyof T] extends [never]
      ? T
      : {
          [K in keyof T as IsEqual<Pick<T, K>, { -readonly [P in K]: T[P] }> extends true
            ? K
            : never]: T[K];
        }
    : never;