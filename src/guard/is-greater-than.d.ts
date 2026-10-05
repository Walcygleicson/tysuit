import type { Absolute, ToInteger, Fractional } from '../number';
import type { IsNegative } from './is-negative';
import type { BuildTuple } from '../array';
import type { Split } from '../string';


/** @private Compara dois números pequenos (nunca superiores a ~17 dígitos). */
type _SmallGT<A extends number, B extends number> =
  BuildTuple<A, unknown> extends [
    ...BuildTuple<B, unknown>,
    unknown,
    ...unknown[],
  ]
    ? true
    : false;

/** @private Compara dígito a dígito, da esquerda pra direita (strings de mesmo comprimento).*/
type _DigitGT<
  A extends string,
  B extends string,
> = A extends `${infer AHead}${infer ATail}`
  ? B extends `${infer BHead}${infer BTail}`
    ? AHead extends BHead
      ? _DigitGT<ATail, BTail>
      : AHead extends `${infer AN extends number}`
        ? BHead extends `${infer BN extends number}`
          ? _SmallGT<AN, BN>
          : false
        : false
    : false
    : false;


type _PadRight<
  S extends string,
  N extends number,
> = Split<S>['length'] extends N
  ? S
  : _SmallGT<N, Split<S>['length']> extends true
    ? _PadRight<`${S}0`, N>
    : S;

type _MaxLen<A extends number, B extends number> =
  _SmallGT<A, B> extends true ? A : B;

type _FractionGT<FA extends string, FB extends string> =
  _MaxLen<Split<FA>['length'], Split<FB>['length']> extends infer N extends
    number
    ? _DigitGT<_PadRight<FA, N>, _PadRight<FB, N>>
  : false;

/**
* @private
* 🔒 internal-helper
* 
* ---
* Conta a quantidade de dígitos do número convertido para inteiro.
*/
type _DigitCount<N extends number> = Split<`${ToInteger<N>}`>['length'];

/** @private Mais dígitos = maior magnitude, com o mesmo tanto de dígitos, compara lexicograficamente.*/
type _MagnitudeGT<A extends number, B extends number> = `${A}` extends `${B}`
  ? false
  : _SmallGT<
        _DigitCount<A>,
        _DigitCount<B>
      > extends true
    ? true
    : _SmallGT<
          _DigitCount<B>,
          _DigitCount<A>
        > extends true
      ? false
      : `${ToInteger<A>}` extends `${ToInteger<B>}`
        ? _FractionGT<Fractional<A>, Fractional<B>>
  : _DigitGT<`${ToInteger<A>}`, `${ToInteger<B>}`>;

      
/** @private Encapsula a lógica final afim de diminuir a poluição visual do utilitário */
type _ValidateGreater<A extends number, B extends number> = `${A}` extends `${B}`
    ? false
    : IsNegative<A> extends true
      ? IsNegative<B> extends true
        ? _MagnitudeGT<Absolute<B>, Absolute<A>> // Entre negativos, o de menor módulo é o maior valor.
        : false
      : IsNegative<B> extends true
        ? true
  : _MagnitudeGT<A, B>;
        
/**
* @private
* 🔒 internal-helper
*
* ---
* Valida se os parâmetros **`A`** e **`B`** são literais numéricos.
*/
type _IsLiteralEntries<A extends number, B extends number> = number extends A | B
  ? false // A ou B não é um literal
  : [A, B] extends [any, never] | [never, any]
    ? false : true

/**
 * Retorna `true` se o literal numérico **`A`** for maior que **`B`**, caso contrário, `false`.
 *
 * ---
 * @template A Literal numérico a ser comparado.
 * @template B Literal numérico de referência.
 * @category *`guard > number`*
 *
 * @example
 * import type { IsGreaterThan } from "tysuit"
 *
 * type A = IsGreaterThan<10, 5> // true
 * type B = IsGreaterThan<1, 15> // false
 * type C = IsGreaterThan<1, -1> // true
 * type D = IsGreaterThan<2, 1.5> // true
 */
export type IsGreaterThan<A extends number, B extends number> = _IsLiteralEntries<A, B> extends true? _ValidateGreater<A, B> : false
