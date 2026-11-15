import type { IsAny } from '../guard';

/** @internal `any` só é removido se `U` for `any`/`unknown`; os demais, por assignability. */
type _Fits<X, U> = 0 extends 1 & X
  ? [unknown] extends [U]
    ? true
    : false
  : [X] extends [U]
    ? true
    : false;

/** @internal Array puro/rest: o comprimento é livre, então filtrar membros da união é exato. */
type _Rest<X, U> = [Exclude<X, U>] extends [never] ? [] : Exclude<X, U>[];

/** @internal Remove elementos da tupla ou array por assignability */
type _RemoveElement< T extends readonly unknown[], U, Acc extends unknown[] = []> = T extends readonly []
  ? Acc
  : T extends readonly [infer H, ...infer R] // elemento obrigatório
    ? _RemoveElement<R, U, _Fits<H, U> extends true ? Acc : [...Acc, H]>
    : T extends readonly [...infer I, infer L] // rest no início: [...X[], Y]
      ? [..._RemoveElement<I, U, Acc>, ...(_Fits<L, U> extends true ? [] : [L])]
      : T extends readonly [(infer H)?, ...infer R] // opcional ou array puro
        ? [number, R] extends [T['length'], T]
          ? [...Acc, ..._Rest<T[number], U>]
          : _RemoveElement<
              R,
              U,
              _Fits<H | undefined, U> extends true ? Acc : [...Acc, H?]
            >
        : never;


/**
 * Removes from **`T`** the elements whose type is assignable to **`U`**.
 *
 * ---
 * @template T The array or tuple.
 * @template U The type to be excluded.
 * @category *`array`*
 *
 * @example
 * import type { Remove } from "tysuit"
 *
 * // 1️⃣ Tuple:
 * type A = Remove<[1, number, string], number> // [string]
 * type B = Remove<[1, number, string], 1> // [number, string]
 *
 * // 2️⃣ Generic array:
 * type C = Remove<string[], string> // []
 * type D = Remove<("foo" | number)[], string> // number[]
 *
 * // 3️⃣ Union type:
 * type E = Remove<[string, number, 1, boolean], string | number> // [boolean]
 * type F = Remove<[string | number, "foo", boolean], string> // [string | number, boolean] (note that 'string | number' is not assignable to 'string', so only the element "foo" is removed. See example G)
 * type G = Remove<[string | number, "foo", boolean], string | number> // [boolean]
 *
 * // 4️⃣ Rest element:
 * type H = Remove<["foo", ...number[]], number> // ["foo"]
 * type I = Remove<["foo", ...number[]], string> // number[]
 *
 * // 5️⃣ 'any' and 'unknown' case:
 * type J = Remove<[string, number, boolean], any> // []
 * type K = Remove<[string, number, boolean], unknown> // []
 * type L = Remove<any, any> // []
 * type M = Remove<any, unknown> // []
 */
export type Remove<T extends readonly unknown[], U> = IsAny<T> extends true
    ? unknown extends U
      ? []
      : any[]
    : T extends unknown[]
      ? _RemoveElement<T, U>
      : Readonly<_RemoveElement<T, U>>