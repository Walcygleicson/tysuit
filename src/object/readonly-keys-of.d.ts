import type { IsEqual } from "../guard";
import type { IfAny } from "../logic";

/** @internal Extrai as chaves readonly de **`T`**. */
type _ExtractReadonlyKey<T> = {
      [K in keyof T]-?: IsEqual<
        { [P in K]: T[K] },
        { -readonly [P in K]: T[K] }
      > extends true
        ? never
        : K;
    }[keyof T];

/**
 * Extracts the union of `readonly` keys from object **`T`**; if there are none, returns `never`.
 *
 * ---
 * @template T The target object.
 * @category *`object > union`*
 *
 * @example
 * import type { ReadonlyKeysOf } from "tysuit"
 *
 * // 1️⃣ String key:
 * type A = ReadonlyKeysOf<{a: any, readonly b: any}> // "b"
 * type B = ReadonlyKeysOf<{a: any, readonly b: any, readonly c?: any}> // "b" | "c"
 *
 * // 2️⃣ Numeric key:
 * type C = ReadonlyKeysOf<{0: any, readonly 1: any, readonly a: any}> // 1 | "a"
 * type D = ReadonlyKeysOf<{readonly [x: number]: any, readonly a: any}> // number | "a"
 *
 * // 3️⃣ Empty object and any:
 * type E = ReadonlyKeysOf<{}> // never
 * type F = ReadonlyKeysOf<any> // any
 */
export type ReadonlyKeysOf<T> = IfAny<T, any, T extends unknown? _ExtractReadonlyKey<T> : never>