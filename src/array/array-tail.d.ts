import type { IsReadonlyArray, IsAny } from '../guard';

/**
 * Retorna uma tupla ou array contendo os elementos de **`T`** exceto o primeiro elemento.
 *
 * ---
 * @template T Array ou tupla
 * @category *`array`*
 *
 * @example
 * import type { ArrayTail } from "tysuit"
 * 
 * // 1️⃣ Tupla fixa:
 * type A = ArrayTail<readonly [0, 1, 2, 3]> // readonly [1, 2, 3]
 * 
 * // 2️⃣ Elementos rest:
 * type B = ArrayTail<[0, 1, ...string[]]> // [1, ...string[]]
 * 
 * // 3️⃣ Array genérico:
 * type C = ArrayTail<string[]> // string[]
 * 
 * // 4️⃣ Resulta em uma tupla vazia:
 * type D = ArrayTail<["foo"]> // []
 * type E = ArrayTail<[]> // []
 */
export type ArrayTail<T extends readonly unknown[]> =
  IsAny<T> extends true
    ? any[]
    : T extends readonly []
      ? T
      : T extends readonly [any?, ...infer Rest]
        ? IsReadonlyArray<T> extends true
          ? Readonly<Rest>
          : Rest
        : never;