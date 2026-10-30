import {expectNotAssignable, expectType} from 'tsd'
import type { TupleShape, IsReadonlyArray } from "../../src"
import {unknown, any, never} from "../const"

//#region 🧪 Tupla fixa:
expectType<TupleShape<[string, number]>>([unknown, unknown])
expectType<TupleShape<[string, number], any>>([any, any]) // Elementos genericamente tipados para any

//#region 🧪 Tupla vazia:
expectType<TupleShape<[]>>([])

//#region 🧪 Readonly:
expectType<TupleShape<readonly [string, number]>>([unknown, unknown] as readonly [unknown, unknown])
expectType<IsReadonlyArray<TupleShape<readonly [string]>>>(true)

//#region 🧪 Elementos opcionais:
expectType<TupleShape<[string, number?]>>([unknown] as [unknown, unknown?])
expectType<TupleShape<[string, number?]>>([unknown, unknown] as [unknown, unknown?])

//#region 🧪 Elementos rest:
expectType<TupleShape<[string, number, ...any[]]>>([unknown, unknown, unknown, unknown, unknown] as [unknown, unknown, ...unknown[]]) // N elementos
expectType<TupleShape<[string, number?, ...any[]]>>([unknown, unknown] as [unknown, unknown?, ...unknown[]])

//#region 🧪 Não atribuível:
expectNotAssignable<TupleShape<[string, number?]>>([unknown, unknown, unknown]) // No máximo 2 elementos.
expectNotAssignable<TupleShape<[string, number, ...any[]]>>([unknown]) // Requer dois elementos opcionais.
expectNotAssignable<TupleShape<[]>>([unknown]) // Requer 0 elementos.

//#region 🧪 União:
expectType<TupleShape<[string, number] | [symbol, boolean?]>>([unknown, unknown] as [unknown, unknown] | [unknown, unknown?])
expectType<TupleShape<[string | number, "foo"]>>([unknown, unknown])

//#region 🧪 Caso de any:
expectType<TupleShape<any>>([unknown])

//#region 🧪 Caso de never:
expectType<TupleShape<never>>(never)