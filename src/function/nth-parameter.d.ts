import type { AnyFunction } from '../pattern';
import type { IsAny, IsNegative, IsTuple } from '../guard';

/**
 * Extracts the type of a function's parameter at the given index. If the provided index is out of range, the resulting type will be `never`.
 *
 * ---
 * @template T The target function.
 * @template N The index of the parameter whose type will be extracted.
 *
 * @example
 * type F = (a: number, b: string, c?: boolean) => any
 *
 * type A = NthParameter<F, 0> // number
 * type B = NthParameter<F, 2> // boolean | undefined
 *
 * // Index out of range:
 * type C = NthParameter<F, 10> // never
 * type D = NthParameter<F, -1> // never
 */
export type NthParameter<T extends AnyFunction, N extends number> =
  IsAny<T> extends true? never :
  IsTuple<Parameters<T>> extends false
    ? IsNegative<N> extends true
      ? never // Com rest, qualquer índice não-negativo é válido; só nega índice negativo
      : Parameters<T>[N]
    : `${N}` extends keyof Parameters<T> // sem rest: N precisa ser uma chave que realmente existe (cobre obrigatórios E opcionais)
      ? Parameters<T>[N]
  : never;
