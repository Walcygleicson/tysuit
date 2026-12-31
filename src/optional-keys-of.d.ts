/**
 * Extracts the union of optional keys from **`T`**.
 *
 * ---
 * @template T The object type to inspect.
 * @category `object > union`
 *
 * @example
 * import type { OptionalKeysOf } from "tysuit"
 *
 * // 1️⃣ Literal object:
 * type A = OptionalKeysOf<{a: string, b?: boolean, c?: number}> // => "b" | "c"
 *
 * // 2️⃣ Tuple:
 * type B = OptionalKeysOf<[0, 1?]> // => "1" (single optional property on the object)
 *
 * // 4️⃣ 'any' case:
 * type C = OptionalKeysOf<any> // => any
 */
export type OptionalKeysOf<T extends object> = unknown extends T
? T
  : T extends unknown
    ? keyof {
        [K in keyof T as T extends { [P in K]-?: T[P] } ? never : K]: never;}
    : never;