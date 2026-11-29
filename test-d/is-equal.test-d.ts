import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { IsEqual } from '../index'

//#region 🧪 Primitivos:
expectType<true>(T as IsEqual<string, string>)
expectType<true>(T as IsEqual<"a", "a">)
expectType<true>(T as IsEqual<true, true>)

expectType<false>(T as IsEqual<"a", string>)
expectType<false>(T as IsEqual<"a", "A">)
expectType<false>(T as IsEqual<string, number>)
expectType<false>(T as IsEqual<true, boolean>)

//#region 🧪 Symbol:
expectType<true>(T as IsEqual<symbol, symbol>)

const sym = Symbol()
expectType<false>(T as IsEqual<symbol, typeof sym>)
expectType<true>(T as IsEqual<typeof sym, typeof sym>)

//#region 🧪 Array:
expectType<true>(T as IsEqual<unknown[], unknown[]>)
expectType<true>(T as IsEqual<unknown[], [...unknown[]]>)
expectType<true>(T as IsEqual<readonly any[], readonly any[]>)

expectType<false>(T as IsEqual<unknown[], [unknown]>)
expectType<false>(T as IsEqual<readonly any[], any[]>)
expectType<false>(T as IsEqual<string[], any[]>)
expectType<false>(T as IsEqual<(string | number)[], ("a" | number)[]>)

//#region 🧪 Array - elemento opcional:
expectType<true>(T as IsEqual<[0?], [0?]>)
expectType<false>(T as IsEqual<[0], [0?]>)

//#region 🧪 Objeto:
expectType<true>(T as IsEqual<{ a: number, b: [0] }, { a: number, b: [0] }>)
expectType<false>(T as IsEqual<{ a: number, b: [0] }, { a: number, b: [number] }>)

//#region 🧪 Objeto - propriedade opcional:
expectType<true>(T as IsEqual<{ a?: number }, { a?: number }>)
expectType<false>(T as IsEqual<{ a?: number }, { a: number }>)
expectType<false>(T as IsEqual<{ a?: number }, { a: number | undefined }>)

//#region 🧪 Objeto - propriedade readonly:
expectType<true>(T as IsEqual<{ readonly a: any }, { readonly a: any }>)
expectType<false>(T as IsEqual<{ readonly a: any}, {a: any}>)

//#region 🧪 Objeto - aninhamento de objetos:
expectType<true>(T as IsEqual<{ a: [0, { b: true }] }, { a: [0, { b: true }] }>)
expectType<false>(T as IsEqual<{ a: [0, { b: true }] }, { a: [0, { b: boolean }] }>)
expectType<false>(T as IsEqual<{a: {b: {c: number}}}, {a: {b: {c?: number}}}>)

//#region 🧪 Função:
expectType<true>(T as IsEqual<() => void, () => void>)
expectType<false>(T as IsEqual<() => void, () => any>)
expectType<false>(T as IsEqual<() => void, (a: any) => void>)
expectType<false>(T as IsEqual<(a: unknown) => void, <T>(a: T) => unknown>)
expectType<true>(T as IsEqual<(a: unknown) => void, (a: unknown) => void>)

//#region 🧪 Função - parâmetro opcional:
expectType<true>(T as IsEqual<(a?: any) => void, (a?: any) => void>)
expectType<false>(T as IsEqual<(a?: any) => void, (a: any) => void>)

//#region 🧪 Função - reotrna união:
expectType<true>(T as IsEqual<() => string | number, () => string | number>)
expectType<false>(T as IsEqual<()=> string | number, ()=> string | 1>)

//#region 🧪 União:
expectType<true>(T as IsEqual<string | number, string | number>)
expectType<false>(T as IsEqual<string | number, string | 1>)

//#region 🧪 Caso de 'any':
expectType<true>(T as IsEqual<any, any>)
expectType<false>(T as IsEqual<any, string>)

//#region 🧪 Caso de 'never':
expectType<true>(T as IsEqual<never, never>)
expectType<false>(T as IsEqual<never, any>)

//#region 🧪 Caso de 'unknown':
expectType<true>(T as IsEqual<unknown, unknown>)
expectType<false>(T as IsEqual<unknown, any>)
expectType<false>(T as IsEqual<unknown, never>)

//#region 🧪 Caso de 'void':
expectType<true>(T as IsEqual<void, void>)
expectType<false>(T as IsEqual<void, any>)
expectType<false>(T as IsEqual<void, never>)
expectType<false>(T as IsEqual<void, unknown>)