import type { ArrayTail } from '../array';
import type { IsTuple } from '../guard';
import type { NonRecursive } from '../union';

/**
 * Testa se uma tupla tem o primeiro elemento obrigatório.
 * 
 * @template P A tupla.
 * @private
 */
type _IsRequiredHead<P extends readonly any[]> = P extends readonly [any, ...any[]]
  ? true
  : false;

/**
 * Aplica readonly em uma tupla
 * 
 * @private
 */
type _ReadonlyDeepTuple<T extends readonly any[]> = T extends readonly []
  ? readonly []
  : _IsRequiredHead<T> extends true
    ? readonly [ReadonlyDeep<T[0]>, ..._ReadonlyDeepTuple<ArrayTail<T>>]
    : readonly [ReadonlyDeep<T[0]>?, ..._ReadonlyDeepTuple<ArrayTail<T>>];

/**
 * Implementação final do utilitário.
 * 
 * @private
 */
type _ApplyReadonlyDeep<T> = T extends readonly any[]
    ? false extends IsTuple<T>
      ? T extends ReadonlyArray<infer U> // Array sem comprimento fixo.
        ? ReadonlyArray<ReadonlyDeep<U>>
        : never
      : _ReadonlyDeepTuple<T> // Tupla de comprimento fixo ou com opcionais.
    : T extends object
      ? { readonly [K in keyof T]: ReadonlyDeep<T[K]> }
      : T;


/**
 * Recursively mark all members of **`T`** as `readonly`.
 *
 * ---
 * @template T The target type.
 * @category *`object`*
 * 
 * @example
 * import type { ReadonlyDeep } from "tynest"
 * 
 * type T = { x: number, y: { z: string[] } }
 * type B = ReadonlyDeep<T> // { readonly x: number, readonly y: { readonly z: string[] } }
 */
export type ReadonlyDeep<T> = T extends NonRecursive? T : _ApplyReadonlyDeep<T>