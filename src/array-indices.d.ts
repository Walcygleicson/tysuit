import type { UnknownArray } from "./array-basics";

/** @internal Extrai os índices de **`T`** */
type _Indices<T extends UnknownArray> = number extends T['length']
  ? number
    : Exclude<keyof T, keyof any[]> extends infer K
      ? K extends `${infer N extends number}`
        ? N
        : never
      : never;


/**
 * Retorna a união dos índices válidos de uma `tupla` ou `array`.
 *
 * ---
 * @template T The array or tuple.
 * @category `array`
 *
 * @example
 * import type { ArrayIndices } from "tysuit"
 *
 * // 1️⃣ Tupla:
 * type A1 = ArrayIndices<[string, number, boolean]> //=> 0 | 1 | 2
 * type A2 = ArrayIndices<[string, number?]> //=> 0 | 1
 * type A3 = ArrayIndices<[]> //=> never
 * 
 * // 2️⃣ Array genérico:
 * type B = ArrayIndices<string[]> //=> number
 * 
 * // 3️⃣ Elemento rest:
 * type C = ArrayIndices<[string, ...number[]]> //=> number
 * 
 * // 4️⃣ Caso de 'any':
 * type D = ArrayIndices<any> //=> any
 */
export type ArrayIndices<T extends UnknownArray> = T extends unknown? _Indices<T> : never