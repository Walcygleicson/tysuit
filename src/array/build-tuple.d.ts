/**
 * @private
 * Encapsula a lógica principal para proteção do parâmetro **`Acc`** (Acumulador).
 */
type _Build<N, T, Acc extends unknown[] = []> = number extends N? T[]: Acc['length'] extends N ? Acc : _Build<N, T, [...Acc, T]>;

/**
 * Builds a fixed-length tuple **`N`** composed of elements of type **`T`**.
 *
 * ---
 * @template N The length of the tuple.
 * @template T The element type.
 * @category *`array`*
 *
 * @example
 * import type { BuildTuple } from "tysuit"
 * 
 * // 1️⃣ Fixed-length:
 * type A = BuildTuple<3, string> // [string, string, string]
 * type B = BuildTuple<2, { name: string; age: number }> // [{ name: string; age: number }, { name: string; age: number }]
 * 
 * // 2️⃣ Numeric literal union:
 * type C = BuildTuple<1 | 2, string> // [string] | [string, string]
 * 
 * // 3️⃣ Undefined length:
 * type D = BuildTuple<number, string> // string[]
 * type E = BuildTuple<any, string> // string[]
 */
export type BuildTuple<N extends number, T> = N extends unknown? _Build<N, T> : never