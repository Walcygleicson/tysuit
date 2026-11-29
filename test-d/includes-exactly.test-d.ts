import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { IncludesExactly } from '../index'

// #region 🧪 Tupla fixa:
expectType<true>(T as IncludesExactly<[number, string], number>)
expectType<false>(T as IncludesExactly<[0, 1, 2], number>)
expectType<true>(T as IncludesExactly<[any, number, string], any>)
expectType<false>(T as IncludesExactly<[number, string, boolean, unknown], any>)
expectType<true>(T as IncludesExactly<readonly [object, {}, []], object>)
expectType<false>(T as IncludesExactly<[{}, [], Set<any>], object>)
expectType<false>(T as IncludesExactly<[0, 1, 2], 0 | 1>)
expectType<true>(T as IncludesExactly<[0, 1, 2], 1>)

// #region 🧪 Array genérico:
expectType<true>(T as IncludesExactly<string[], string>)
expectType<false>(T as IncludesExactly<string[], any>)
expectType<true>(T as IncludesExactly<(string | number)[], string>)
expectType<false>(T as IncludesExactly<(string | number)[], string | number>)
expectType<true>(T as IncludesExactly<any[], any>)
expectType<false>(T as IncludesExactly<any[], unknown>)

// #region 🧪 Array vazio:
expectType<false>(T as IncludesExactly<readonly [], never>)
expectType<false>(T as IncludesExactly<[], void>)
expectType<false>(T as IncludesExactly<[], any>)
expectType<false>(T as IncludesExactly<[], unknown>)

// #region 🧪 Elemento opcional:
expectType<true>(T as IncludesExactly<[0, 1?], 1 | undefined>)
expectType<false>(T as IncludesExactly<[0, 1?], 1>)
expectType<false>(T as IncludesExactly<[0, 1?], undefined>)

// #region 🧪 Elemento rest à direita:
expectType<true>(T as IncludesExactly<[number, ...string[]], string>)

// #region 🧪 União de tipo de elemento:
expectType<true>(T as IncludesExactly<[0 | 1, string], 0 | 1>)
expectType<false>(T as IncludesExactly<[0 | 1, string], 1>)
expectType<false>(T as IncludesExactly<[0 | 1, string], 0 | 1 | 2>)

// #region 🧪 União de array:
expectType<true>(T as IncludesExactly<[number, string] | [number, boolean], number>)
expectType<false>(T as IncludesExactly<[0, 1] | [2, 3], number>)
expectType<boolean>(T as IncludesExactly<[number, string] | [symbol, boolean], number>) // Apenas um array da união contém o eleemnto 'number'

// #region 🧪 Caso de 'any':
expectType<true>(T as IncludesExactly<any, any>)
expectType<false>(T as IncludesExactly<any, string>)

// #region 🧪 Caso de 'never':
expectType<never>(T as IncludesExactly<never, never>)
expectType<never>(T as IncludesExactly<never, any>)

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = IncludesExactly<unknown, any> // unknown não é atribuível a array

//#region 🧪 Recursão infinita:

type A = [0, 1, 2, B];
type B = { a: any, b: A };

expectType<true>(T as IncludesExactly<A, B>)
expectType<true>(T as IncludesExactly<A, 1>)
expectType<false>(T as IncludesExactly<A, number>)