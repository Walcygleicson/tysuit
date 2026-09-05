/**
 * @private
 * Encapsula a lógica principal para proteção do parâmetro **`Acc`** (Acumulador).
 */
type _Build<L, T, Acc extends unknown[] = []> = number extends L? T[]: Acc['length'] extends L ? Acc : _Build<L, T, [...Acc, T]>;

/**
 * Builds a fixed-length tuple **`L`** composed of elements of type **`T`**.
 *
 * ---
 * @template L The length of the tuple.
 * @template T The element type.
 * @category *`array`*
 *
 * @example
 * import type { BuildTuple } from "tynest"
 * 
 * type A = BuildTuple<3, string> // [string, string, string]
 * type B = BuildTuple<2, { name: string; age: number }> // [{ name: string; age: number }, { name: string; age: number }]
 * 
 * // ⚠️ Passing the generic type "number" instead of a numeric literal results in a variable-length array (T[]), not a tuple:
 * type C = BuildTuple<number, string> // string[]
 */
export type BuildTuple< L extends number, T> = _Build<L, T>