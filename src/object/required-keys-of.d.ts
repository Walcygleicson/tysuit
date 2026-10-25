import type { IsEqual } from "../guard";
import type { IfAny } from "../logic";

/** @internal Extrai as chaves obrigatórias de **`T`**. */
type _ExtractRequiredKey<T> = {
  [K in keyof T]-?: IsEqual<
    { [P in K]: T[K] },
    { [P in K]-?: T[K] }
  > extends true
    ? K
    : never
}[keyof T];

/**
 * Extracts the union of required keys from object **`T`**; if there are
 * none, returns `never`.
 *
 * ---
 * @template T The target object.
 * @category *`object > union`*
 *
 * @example
 * import type { RequiredKeysOf } from "tysuit"
 *
 * // 1️⃣ String key:
 * type A = RequiredKeysOf<{a: any, b?: any}> // "a"
 * type B = RequiredKeysOf<{a: any, b?: any, c: any}> // "a" | "c"
 *
 * // 2️⃣ Numeric key:
 * type C = RequiredKeysOf<{0: any, 1?: any, a: any}> // 0 | "a"
 * type D = RequiredKeysOf<{[x: number]: any, a: any}> // number | "a"
 *
 * // 3️⃣ Empty object and any:
 * type E = RequiredKeysOf<{}> // never
 * type F = RequiredKeysOf<any> // any
 */
export type RequiredKeysOf<T> = IfAny<T, any, T extends unknown ? _ExtractRequiredKey<T> : never>