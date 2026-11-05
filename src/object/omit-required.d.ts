import type { IsAny } from "../guard";
/** @internal Remove as propriedades opcionais. */
type _FilterRequired<T> = T extends readonly unknown[] // Evita vaza [x: number], toString e toLocaleString
        ? { [K in keyof T as Pick<T, K> extends Required<Pick<T, K>> ? never : K]: T[K]}
        : { [K in keyof T as {} extends Pick<T, K> ? K : never]: T[K]} // Outros objetos (trata melhor {[x: sting]: any}, o ramo acima retorna {} para index signature, este mantém intacto)

/**
 * Omits all required properties of **`T`**.
 *
 * ---
 * @template T The type for filtering.
 * @category *`object`*
 *
 * @example
 * import type { OmitRequired } from "tysuit"
 *
 * // 1️⃣ Common example:
 * type A = OmitRequired<{a: string, b: number, c?: boolean}> // {c?: boolean}
 *
 * // 2️⃣ All properties required:
 * type B = OmitRequired<{a: string, b: number, c: boolean}> // {}
 *
 * // 3️⃣ Array object:
 * type C = OmitRequired<["foo", "bar"]> // {} (all properties of the 'array' object are removed)
 * type D = OmitRequired<["foo", "bar"?]> // {1?: "bar"} (only the optional element at index 1 remains)
 *
 * // 4️⃣ Index signature case:
 * type E = OmitRequired<{[x: string]: any}> // {}
 *
 * // 5️⃣ 'any' case:
 * type F = OmitRequired<any> // any
 */
export type OmitRequired<T> = IsAny<T> extends true
  ? any
  : T extends unknown
    ? [keyof T] extends [never]
      ? T
      : _FilterRequired<T>
    : never;