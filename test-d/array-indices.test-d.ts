import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { ArrayIndices } from '../index'

//#region 🧪 Tupla fixa:
expectType<0 | 1 | 2>(T as ArrayIndices<["a", "b", "c"]>)

//#region 🧪 Array genérico:
expectType<number>(T as ArrayIndices<string[]>)

//#region 🧪 Array vazio:
expectType<never>(T as ArrayIndices<[]>)

//#region 🧪 Um único elemento:
expectType<0>(T as ArrayIndices<[string]>)

//#region 🧪 Elemento opcional:
expectType<0 | 1>(T as ArrayIndices<[string, number?]>)
expectType<0 | 1 | 2>(T as ArrayIndices<[string?, number?, boolean?]>)

//#region 🧪 Elemento rest:
expectType<number>(T as ArrayIndices<[string, ...number[]]>)
expectType<number>(T as ArrayIndices<[...number[]]>)

//#region 🧪 União de arrays:
expectType<0 | 1 | 2>(T as ArrayIndices<[string] | [string, number, boolean]>)
expectType<0 | 1>(T as ArrayIndices<[] | [string, number]>)

//#region 🧪 Caso de 'any':
expectType<number>(T as ArrayIndices<any>)

//#region 🧪 Caso de 'never':
expectType<never>(T as ArrayIndices<never>)

//#region 🧪 Teste de erros:
//@ts-expect-error
type _1 = ArrayIndices<unknown>
//@ts-expect-error
type _2 = ArrayIndices<{}>