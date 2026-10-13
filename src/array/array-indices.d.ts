import type { IfAny } from "../logic";

/** @internal Extrai os índices de **`T`** sem tratar entrada de **`any`**. */
type _GetIndices<T extends readonly unknown[]> = number extends T['length']
  ? number
    : Exclude<keyof T, keyof any[]> extends infer K
      ? K extends `${infer N extends number}`
        ? N
        : never
      : never;


/**
 * Returns a union of the numeric index literals of a tuple or array whose length is known. Returns `number` for arrays of unknown length and `never` for empty arrays.
 *
 * ---
 * @template T The array or tuple.
 * @category *`array`*
 *
 * @example
 * import type { ArrayIndices } from "tysuit"
 *
 * // Fixed-length array:
 * type A = ArrayIndices<[string, number, boolean]> // 0 | 1 | 2
 * // Variable-length array (optional element):
 * type B = ArrayIndices<[string, number?]> // 0 | 1
 * // Empty array:
 * type C = ArrayIndices<[]> // never
 * // Array of unknown length. The type cannot extract the union:
 * type D = ArrayIndices<string[]> // number
 * type E = ArrayIndices<[string, ...number[]]> // number
 */
export type ArrayIndices<T extends readonly unknown[]> = IfAny<T, never, _GetIndices<T>>