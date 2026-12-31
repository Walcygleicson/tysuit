import type { KeyOfUnion } from "./key-of-union";
import type { IsAny, IsEitherNever } from "./guard-basics";


/**
 * Returns `true` if **`K`** is an optional key of **`T`**, otherwise `false`.
 *
 * ---
 * @template T The target type to inspect.
 * @template K The key of **`T`**.
 * @category `object > guard`
 *
 * @example
 * import type { IsOptionalKey } from "tysuit"
 *
 * // 1️⃣ Literal object:
 * type A1 = IsOptionalKey<{a: string, b?: number}, "a"> // => false
 * type A2 = IsOptionalKey<{a: string, b?: number}, "b"> // => true
 *
 * // 2️⃣ Symbol key:
 * const sym = Symbol()
 * type B1 = IsOptionalKey<{[sym]: string}, typeof sym> // => false
 * type B2 = IsOptionalKey<{[sym]?: string}, typeof sym> // => true
 *
 * // 3️⃣ Union of keys:
 * type C1 = IsOptionalKey<{a: string, b: number}, "a" | "b"> // => false
 * type C2 = IsOptionalKey<{a: string, b?: number}, "a" | "b"> // => boolean ("a" is required, while "b" is optional)
 *
 * // 4️⃣ 'any' case:
 * type D1 = IsOptionalKey<any, any> // => boolean
 * type D2 = IsOptionalKey<{a: string, b?: number}, any> // => boolean
 *
 * // 5️⃣ 'never' case:
 * type E = IsOptionalKey<{a: string, b: number}, never> // => never
 */
export type IsOptionalKey<T extends object, K extends KeyOfUnion<T>> = IsEitherNever<T, K> extends true // Se qualquer um dos parâmetros for never, retorna never
    ? never
    : IsAny<T | K> extends true // Trata any antes das condições distributivas.
      ? boolean
      : T extends unknown
        ? K extends keyof T
          ? Pick<T, K> extends Record<K, unknown>
            ? false
            : true
          : never
        : never;