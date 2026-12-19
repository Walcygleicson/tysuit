import { expectType, expectAssignable, expectNotAssignable } from 'tsd'
import { SYM, T } from './test-helpers'
import type { NonEmpty } from '../index'

// #region 🧪 Padrão:
expectAssignable<NonEmpty<{ a?: number, b?: string }>>({ a: 1 })
expectNotAssignable<NonEmpty<{ a?: number, b?: string }>>({})
expectNotAssignable<NonEmpty<{ readonly a?: number }>>({})

//#region 🧪 Genérico 'object':
expectType<never>(T as NonEmpty<object>)

//#region 🧪 Objeto vazio:
expectType<never>(T as NonEmpty<{}>)

// #region 🧪 Chave simbólica:
expectNotAssignable<NonEmpty<{[SYM]?: number}>>({})

// #region 🧪 Caso de array:
expectAssignable<NonEmpty<[0?, 1?]>>([]) // Trata o array como um objeto aberto, logo, não valida seus elementos

//#region 🧪 Caso de 'any':
expectType<any>(T as NonEmpty<any>)

//#region 🧪 Caso de 'never':
expectType<never>(T as NonEmpty<never>)

// #region 🧪 Espera erro:
//@ts-expect-error
const a: NonEmpty<{ [SYM]?: number }> = {}
//@ts-expect-error
const b: NonEmpty<{ a?: number, b?: any }> = {} as { a?: 1, b?: 2 }
//@ts-expect-error
const c: NonEmpty<object> = {}
//@ts-expect-error
const d: NonEmpty<{ a?: 1 } | { b?: 2 }> = T as { a?: 1 } | { b: 2 }
//@ts-expect-error
const e: NonEmpty<{}> = { a: 1 }
//ts-expect-error
const f: NonEmpty<any> = { a: 1 }