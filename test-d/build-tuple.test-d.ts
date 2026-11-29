import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { BuildTuple } from '../index'

//#region 🧪 Tupla de comprimento fixo:
expectType<[string, string, string]>(T as BuildTuple<3, string>)
expectType<[{ a: number }]>(T as BuildTuple<1, { a: number }>)
expectType<[]>(T as BuildTuple<0, string>)

//#region 🧪 Elemento opcional:
expectType<[[string?], [string?]]>(T as BuildTuple<2, [string?]>)

// #region 🧪 União de tipo dos elementos:
expectType<[string | number, string | number]>(T as BuildTuple<2, string | number>)

//#region 🧪 União de literal de comprimento:
expectType<[string] | [string, string]>(T as BuildTuple<1 | 2, string>)

//#region 🧪 Readonly:
expectType<[readonly [], readonly []]>(T as BuildTuple<2, readonly []>)

//#region 🧪 Comprimento genérico 'number':
expectType<string[]>(T as BuildTuple<number, string>)

//#region 🧪 Comprimento decimal:
expectType<never>(T as BuildTuple<1.5, string>)

//#region 🧪 Comprimento negativo:
expectType<never>(T as BuildTuple<-1, string>)

//#region 🧪 Comprimento muito grande:
expectType<never>(T as BuildTuple<99999, string>)

//#region 🧪 Caso de any:
expectType<string[]>(T as BuildTuple<any, string>)
expectType<any[]>(T as BuildTuple<any, any>)

//#region 🧪 Caso de never:
expectType<never>(T as BuildTuple<never, string>)
expectType<never>(T as BuildTuple<never, never>)

//#region 🧪 Espera erro:
//@ts-expect-error
type _1 = BuildTuple<void, any>