/**
 * Extracts the union of required keys from **`T`**.
 *
 * ---
 * @template T The target object.
 * @category `object > union`
 *
 * @example
 * import type { RequiredKeysOf } from "tysuit"
 *
 * // 1️⃣ String key:
 * type A1 = RequiredKeysOf<{a: any, b?: any}> // => "a"
 * type A2 = RequiredKeysOf<{a: any, b?: any, c: any}> // => "a" | "c"
 *
 * // 2️⃣ Numeric key:
 * type B1 = RequiredKeysOf<{0: any, 1?: any, 2: any}> // => 0 | 2
 * type B2 = RequiredKeysOf<{[x: number]: any, a: any}> // => number | "a"
 *
 * // 3️⃣ Empty object and any:
 * type C1 = RequiredKeysOf<{}> // => never
 * type C2 = RequiredKeysOf<any> // => any
 * 
 * // 4️⃣ Set, Array and more...:
 * type D1 = RequiredKeysOf<[0, 1?]> // => number | "0" | "length" | "push" | ... (without "1")
 * type D2 = RequiredKeysOf<Set<number>> // => "add" | "clear " | "delete" | ...
 * 
 * // 5️⃣ Function case:
 * type E = RequiredKeysOf<()=> void> // => never
 */
export type RequiredKeysOf<T extends object> = unknown extends T
  ? T
  : T extends unknown
    ? { [K in keyof T as Pick<T, K> extends Required<Pick<T, K>> ? K : never]: K } extends infer M
      ? M[keyof M]
      : never
    : never;