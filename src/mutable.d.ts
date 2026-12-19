import type { NonRecursive } from './non-recursive';
import type { Primitive } from './primitive-basics';

/**
 * Removes the `readonly` modifier from all properties of **`T`** (shallow).
 *
 * ---
 * @template T The target type.
 * @category `object`
 *
 * @example
 * import type { Mutable } from "tysuit"
 *
 * // 1️⃣ Default:
 * type A1 = Mutable<{ readonly a: string, readonly b?: number }> // => { a: string, b?: number }
 * type A2 = Mutable<{ readonly a: string } | { readonly b?: number }> // => { a: string } | { b?: number }
 *
 * // 2️⃣ Array:
 * type B = Mutable<readonly [0, 1, 2]> // => [0, 1, 2]
 *
 * // 3️⃣ Readonly collections:
 * type C1 = Mutable<ReadonlySet<number>> // => Set<number>
 * type C2 = Mutable<ReadonlyMap<string, number>> // => Map<string, number>
 *
 * // 4️⃣ Unchanged types:
 * type D1 = Mutable<any> // => any
 * type D2 = Mutable<() => void> // => () => void
 */
export type Mutable<T> = T extends unknown
  ? _Special<T> extends [true, infer R]
    ? R
    : { -readonly [P in keyof T]: T[P] }
  : never;

/**@internal Retorna [true, resultado/**`T`**] para o que não deve ser mapeado; retorna apenas false para o resto (Helper utilizado apenas para melhorar a visualização do hover em Mutable)*/
type _Special<T> = unknown extends T
  ? [true, T]
  : T extends Primitive | NonRecursive
    ? [true, T]
    : T extends ReadonlySet<infer E>
      ? [true, ReadonlySet<E> extends T ? Set<E> : T] // só converte o ReadonlySet exato (Set e subclasses ficam como estão)
      : T extends ReadonlyMap<infer K, infer V>
        ? [true, ReadonlyMap<K, V> extends T ? Map<K, V> : T]
        : false;
