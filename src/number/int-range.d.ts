import type { BuildTuple } from '../../src/array';
import type { IsAny, IsFloat, IsGreaterThan, IsNegative, IsNever } from '../guard';
import type { Absolute } from './absolute';

type _Neg<N extends number> = N extends 0
  ? 0
  : `-${N}` extends `${infer R extends number}`
    ? R
    : never;

type _Range<
  End extends number,
  Skip extends number,
  Counter extends unknown[],
  Remaining extends unknown[],
  Acc extends number,
> = Remaining extends [unknown, ...infer Rest extends unknown[]]
  ? Counter['length'] extends End
    ? Acc
    : _Range<End, Skip, [...Counter, unknown], Rest, Acc>
  : Counter['length'] extends End
    ? Acc | End
    : _Range<
        End,
        Skip,
        [...Counter, unknown],
        BuildTuple<Skip, unknown>,
        Acc | Counter['length']
      >;


type _NegativeRange<
  End extends number,
  Skip extends number,
  Magnitude extends unknown[],
  Remaining extends unknown[],
  Acc extends number,
  Floor extends number,
> = Magnitude['length'] extends Floor
  ? Floor extends 0
    ? _Range<End, Skip, [], Remaining, Acc> // cruzou o zero
    : Remaining extends [unknown, ...unknown[]]
      ? Acc
      : Acc | _Neg<Floor>
  : Magnitude extends [unknown, ...infer Rest extends unknown[]]
    ? Remaining extends [unknown, ...infer RRest extends unknown[]]
      ? _NegativeRange<End, Skip, Rest, RRest, Acc, Floor>
      : _NegativeRange<
          End,
          Skip,
          Rest,
          BuildTuple<Skip, unknown>,
          Acc | _Neg<Magnitude['length']>,
          Floor
        >
    : Acc;

/** @private Valida a entrada do Step. */
type _IsValidStep<N extends number> = true extends
  | IsNegative<N>
  | IsFloat<N>
  | IsAny<N>
  | IsNever<N>
  ? false
  : true

/**@private Valida a entrada dos valores de range. */
type _IsValidRange<A extends number, B extends number> = true extends
  | IsAny<A>
  | IsNever<A>
  ? false
  : true extends
    | IsAny<B>
    | IsNever<B>
    ? false
    : true


type _BuildRange<A extends number, B extends number, X extends number> =
  _IsValidRange<A, B> extends false? never :
  number extends A | B // Se A e/ou B forem o genérico number, deve retornar number.
  ? number
  : IsGreaterThan<A, B> extends true
    ? never
    : IsNegative<A> extends true
      ? _NegativeRange<
          B,
          X,
          BuildTuple<Absolute<A>, unknown>,
          [],
          never,
          IsNegative<B> extends true ? Absolute<B> : 0
        >
  : _Range<B, X, BuildTuple<A, unknown>, [], never>;
      

/**
 * Decomposes a numeric range into a union of numeric literals, optionally skipping values between each one.
 *
 * ---
 * @template A First value of the range (inclusive).
 * @template B Last value of the range (inclusive, only if reached exactly by the step).
 * @template N How many values to skip between each included literal. Defaults to `0` (sequential).
 * @category *`number`*
 *
 * @example
 * import type { IntRange } from "tysuit"
 *
 * type A = IntRange<0, 5>     // 0 | 1 | 2 | 3 | 4 | 5
 * type B = IntRange<0, 10, 2> // 0 | 3 | 6 | 9
 * type C = IntRange<5, 3>     // never (Does not support descending order for the range)
 * type D = IntRange<-3, 3>    // -3 | -2 | -1 | 0 | 1 | 2 | 3
 */
export type IntRange<A extends number, B extends number, N extends number = 0> = _IsValidStep<N> extends true? _BuildRange<A, B, N> : never
  