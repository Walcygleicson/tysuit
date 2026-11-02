import type { KeyOfUnion } from "../union";
import type { IsAny } from "./is-any";
import type { IsEitherNever } from "./is-either-never";

/**
 * Returns `true` if **`K`** is a required key of **`T`**, otherwise `false`.
 *
 * ---
 * @template T The target object.
 * @template K The key of **`T`**.
 * @category *`guard > object`*
 *
 * @example
 * import type { IsRequiredKey } from "tysuit"
 *
 * // 1️⃣ Literal object:
 * type A = IsRequiredKey<{a: string, b?: number}, "a"> // true
 * type B = IsRequiredKey<{a: string, b?: number}, "b"> // false
 *
 * // 2️⃣ Symbol key
 * const sym = Symbol()
 * type C = IsRequiredKey<{[sym]: string}, typeof sym> // true
 * type D = IsRequiredKey<{[sym]?: string}, typeof sym> // false
 *
 * // 3️⃣ Union of keys:
 * type E = IsRequiredKey<{a: string, b: number}, "a" | "b"> // true
 * type F = IsRequiredKey<{a: string, b?: number}, "a" | "b"> // boolean ("a" is required, while "b" is optional)
 *
 * // 4️⃣ any case:
 * type G = IsRequiredKey<any, any> // boolean
 * type H = IsRequiredKey<{a: string, b?: number}, any> // boolean
 *
 * // 5️⃣ never case:
 * type I = IsRequiredKey<{a: string, b: number}, never> // false
 */
export type IsRequiredKey<T extends object, K extends KeyOfUnion<T>> = IsEitherNever<T, K> extends true
  ? false
  : IsAny<T | K> extends true? boolean : T extends unknown
      ? K extends keyof T
        ? Pick<T, K> extends Required<Pick<T, K>> ? true : false
        : never
      : never;