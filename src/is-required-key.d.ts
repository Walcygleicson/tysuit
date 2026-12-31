import type { KeyOfUnion } from "./key-of-union";
import type { IsEitherNever, IsAny } from "./guard-basics";

/**
 * Returns `true` if **`K`** is a required key of **`T`**, otherwise `false`.
 *
 * ---
 * @template T The target type to inspect.
 * @template K The key of **`T`**.
 * @category `object > guard`
 *
 * @example
 * import type { IsRequiredKey } from "tysuit"
 *
 * // 1️⃣ Literal object:
 * type A1 = IsRequiredKey<{a: string, b?: number}, "a"> // => true
 * type A2 = IsRequiredKey<{a: string, b?: number}, "b"> // => false
 *
 * // 2️⃣ Symbol key:
 * const sym = Symbol()
 * type B1 = IsRequiredKey<{[sym]: string}, typeof sym> // => true
 * type B2 = IsRequiredKey<{[sym]?: string}, typeof sym> // => false
 *
 * // 3️⃣ Union of keys:
 * type C1 = IsRequiredKey<{a: string, b: number}, "a" | "b"> // => true
 * type C2 = IsRequiredKey<{a: string, b?: number}, "a" | "b"> // => boolean
 *
 * // 4️⃣ 'any' case:
 * type D1 = IsRequiredKey<any, any> // => boolean
 * type D2 = IsRequiredKey<{a: string, b?: number}, any> // => boolean
 *
 * // 5️⃣ 'never' case:
 * type E1 = IsRequiredKey<{a: string}, never> // => never
 * type E2 = IsRequiredKey<never, never> // => never
 */
export type IsRequiredKey<T extends object, K extends KeyOfUnion<T>> = IsEitherNever<T, K> extends true
  ? never // Propaga never quando não há entradas para avaliar.
  : IsAny<T | K> extends true // Trata any antes das condições distributivas.
    ? boolean
    : T extends unknown
      ? K extends keyof T
        ? Pick<T, K> extends Record<K, unknown>
          ? true
          : false
        : never
      : never;