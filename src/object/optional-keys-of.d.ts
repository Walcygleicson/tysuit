import type { IsEqual } from "../guard";

/**
 * Extracts the union of optional keys from **`T`**.
 *
 * ---
 * @template T The object for filtering.
 * @category *`object > union`*
 *
 * @example
 * import type { OptionalKeysOf } from "tysuit"
 *
 * // 1️⃣ Literal object:
 * type A = OptionalKeysOf<{a: string, b?: boolean, c?: number}> // "b" | "c"
 * type B = OptionalKeysOf<{a: string, b?: boolean} | {c?: number}> // "b" | "c"
 *
 * // 2️⃣ No optional keys:
 * type C = OptionalKeysOf<{a: string, b: boolean, c: number}> // never
 *
 * // 3️⃣ Returns 'never':
 * type D = OptionalKeysOf<{}> // never
 * type E = OptionalKeysOf<object> // never
 *
 * // 4️⃣ 'any' case:
 * type F = OptionalKeysOf<any> // any
 */
export type OptionalKeysOf<T extends object> = IsEqual<T, any> extends true
  ? any
  : T extends unknown
    ? { [K in keyof T]-?: Pick<T, K> extends Required<Pick<T, K>> ? never : K }[keyof T]
    : never;