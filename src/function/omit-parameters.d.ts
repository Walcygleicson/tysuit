import type { AnyFunction } from '../pattern';
import type { IsEqual, IsAny } from '../guard';

// type Equal<A, B> =
//   (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
//     ? true
//     : false;

type ToUnion<I extends number | readonly number[]> = I extends readonly number[]
  ? I[number]
  : I;

// Percorre a tupla marcando a posição atual; pula os índices presentes em `Omit`.
type OmitAtIndices<T extends readonly unknown[], Omit extends number, Idx extends readonly unknown[] = []> = T extends readonly []
  ? []
  : T extends readonly [infer ReqHead, ...infer ReqTail] // cabeça garantidamente presente (obrigatória)
    ? Idx['length'] extends Omit
      ? OmitAtIndices<ReqTail, Omit, [...Idx, unknown]>
      : [ReqHead, ...OmitAtIndices<ReqTail, Omit, [...Idx, unknown]>]
    : T extends readonly [(infer OptHead)?, ...infer OptTail]
      ? IsEqual<OptTail, T> extends true
        ? T // ponto fixo: T já é puramente rest (ex: boolean[]) -> preserva como está
        : Idx['length'] extends Omit
          ? OmitAtIndices<OptTail, Omit, [...Idx, unknown]>
          : [OptHead?, ...OmitAtIndices<OptTail, Omit, [...Idx, unknown]>]
      : T;

/**
 * Extracts every parameter of a function type **`F`** except the ones at the given index (or indices),
 * correctly handling optional and rest parameters.
 * 
 * ---
 * @note Pode retornar `never` para alguns casos extremos.
 *
 * ---
 * @template F The target function.
 * @template I A single parameter index, or a tuple of indices, to exclude.
 *
 * @example
 * type F = (a: string, b: number, c?: boolean) => any
 *
 * type A = OmitParameters<F, 1>       // [string, c?: boolean]
 * type B = OmitParameters<F, [0, 2]>  // [number]
 */
export type OmitParameters<F extends AnyFunction, I extends number | readonly number[]> = IsAny<F> extends true? never : OmitAtIndices<Parameters<F>, ToUnion<I>>;
/**
 * Extracts the types of a function's parameters into a tuple, omitting the parameters corresponding to the provided indices. If the function has no parameters, the resulting type will be an empty tuple.
 *
 * ---
 * @template T The target function.
 * @template I Tuple containing the indices of the parameters to exclude.
 *
 * @example
 * function withParams(a: number, b: string, c: boolean): any
 *
 * type A = OmitParameters<typeof withParams, [1]> // [number, boolean]
 *
 * // Out-of-scope indices are ignored:
 * type B = OmitParameters<typeof withParams, [99]> // [number, string, boolean] (Nothing is removed)
 *
 * // Function with no parameters:
 * function noParams(): any
 * type C = OmitParameters<typeof noParams, [0, 1]> // [] (No parameters to remove)
 *
 */
//export type OmitParameters< T extends AnyFunction, I extends readonly number[]> = OmitTupleIndices<Parameters<T>, I>;
