import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { IsReadonlyArray } from '../index'

// #region 🧪 Tupla fixa:
expectType<true>(T as IsReadonlyArray<readonly [0, 1]>)
expectType<false>(T as IsReadonlyArray<[0, 1]>)

// #region 🧪 Array genérico:
expectType<true>(T as IsReadonlyArray<readonly string[]>)
expectType<false>(T as IsReadonlyArray<string[]>)

// #region 🧪 Array vazio:
expectType<true>(T as IsReadonlyArray<readonly []>)
expectType<false>(T as IsReadonlyArray<[]>)

// #region 🧪 União de array:
expectType<true>(T as IsReadonlyArray<readonly [0, 1] | readonly string[]>)
expectType<false>(T as IsReadonlyArray<[0, 1] | string[]>)
expectType<boolean>(T as IsReadonlyArray<readonly [0, 1] | string[]>)

// #region 🧪 Caso de 'any':
expectType<boolean>(T as IsReadonlyArray<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as IsReadonlyArray<never>)

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = IsReadonlyArray<unknown>
//@ts-expect-error
type _2 = IsReadonlyArray<{}>