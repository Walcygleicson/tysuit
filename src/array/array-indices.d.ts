/** @internal Extrai os índices de **`T`** */
type _GetIndices<T extends readonly unknown[]> = number extends T['length']
  ? number
    : Exclude<keyof T, keyof any[]> extends infer K
      ? K extends `${infer N extends number}`
        ? N
        : never
      : never;


/**
 * Returns the union of the numerical indices of a tuple or array **`T`**. Returns `number` for an undefined length.
 *
 * ---
 * @template T The array or tuple.
 * @category *`array`*
 *
 * @example
 * import type { ArrayIndices } from "tysuit"
 *
 * // 1️⃣ Fixed-length array:
 * type A = ArrayIndices<[string, number, boolean]> // 0 | 1 | 2
 * 
 * // 2️⃣ Variable-length array (optional element):
 * type B = ArrayIndices<[string, number?]> // 0 | 1
 * 
 * // 3️⃣ Empty array:
 * type C = ArrayIndices<[]> // never
 * 
 * // 4️⃣ Array of unknown length. The type cannot extract the union:
 * type D = ArrayIndices<string[]> // number
 * type E = ArrayIndices<[string, ...number[]]> // number
 */
export type ArrayIndices<T extends readonly unknown[]> = T extends unknown? _GetIndices<T> : never