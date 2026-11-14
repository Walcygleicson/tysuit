import type { IsAny } from '../guard/is-any';
import type { IsEqual } from '../guard/is-equal';
import type { ExcludeStrict } from '../union';

/** @internal `true` se todo membro de `X` é estritamente igual a algum membro de `U`. */
type _Covered<X, U> = [X] extends [never]
  ? IsEqual<X, U>
  : [ExcludeStrict<X, U>] extends [never]
    ? true
  : false;
    
/** @internal Array puro/rest: o comprimento é livre, então filtrar membros da união é exato. */
type _Rest<X, U> = [X] extends [never]
  ? IsEqual<X, U> extends true ? [] : never[]
  : [ExcludeStrict<X, U>] extends [never] ? [] : ExcludeStrict<X, U>[];

/** @internal `Acc` acumula o resultado e mantém a recursão em cauda. */
type _Remove<T extends readonly unknown[], U, Acc extends unknown[] = []> = T extends readonly []
  ? Acc

  : T extends readonly [infer H, ...infer R] // elemento obrigatório
    ? _Covered<H, U> extends true
      ? _Remove<R, U, Acc>
      : _Remove<R, U, [...Acc, H]>
      
    : T extends readonly [...infer I, infer L] // rest no início: [...X[], Y]
      ? [..._Remove<I, U, Acc>, ...(_Covered<L, U> extends true ? [] : [L])]
      
      : T extends readonly [(infer H)?, ...infer R] // opcional ou array puro
        ? [number, R] extends [T['length'], T]
          ? [...Acc, ..._Rest<T[number], U>]
          : _Covered<H | undefined, U> extends true
            ? _Remove<R, U, Acc>
            : _Remove<R, U, [...Acc, H?]>
        : never;

/**
 * Removes from **`T`** the elements whose type is exactly equal to any member of **`U`**.
 *
 * ---
 * @template T The target array or tuple.
 * @template U The exact type of the element to be removed.
 *
 * @example
 * import type { RemoveExactly } from "tysuit"
 *
 * // 1️⃣ Tuple:
 * type A = RemoveExactly<[string, number, 1], number> // [string, 1]
 * type B = RemoveExactly<[string, number, 1], 1> // [string, number]
 *
 * // 2️⃣ Generic array:
 * type C = RemoveExactly<string[], string> // []
 * type D = RemoveExactly<(0 | 1)[], number> // (0 | 1)[] (nothing to remove)
 * type E = RemoveExactly<(0 | 1)[], 1> // 0[]
 *
 * // 3️⃣ Optional element:
 * type F = RemoveExactly<[0, 1, 2?], 2> // [0, 1, 2?] (does not remove because the element '2?' has the type 'undefined | 2')
 * type G = RemoveExactly<[0, 1, 2?], undefined | 2> // [0, 1]
 *
 * // 4️⃣ Union type:
 * type H = RemoveExactly<[string, number, 1], string | number> // [1]
 * type I = RemoveExactly<[string | number, string, 1], string | 1> // [string | number]
 * type J = RemoveExactly<[string | number, string, 1], string | number> // [1]
 *
 * // 5️⃣ Rest element:
 * type K = RemoveExactly<[string, ...number[]], string> // number[]
 * type L = RemoveExactly<[string, ...number[]], number> // [string]
 */
export type RemoveExactly<T extends readonly unknown[], U> = IsAny<T> extends true
    ? any
    : T extends unknown[]
      ? _Remove<T, U>
      : Readonly<_Remove<T, U>>;
