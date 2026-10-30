import {expectAssignable, expectError, expectNotAssignable, expectType} from 'tsd'
import type { NonEmptyObject } from "../../src"

const never = undefined as never
type T = {
    foo?: any,
    readonly bar?: any,
};

//#region 🧪 Atribuíbel:
expectAssignable<NonEmptyObject<T>>({ foo: 0 })
expectAssignable<NonEmptyObject<T>>({ bar: 0 })

//#region 🧪 Objeto vazio:
expectAssignable<NonEmptyObject<{}>>(never)

//#region 🧪 Não atribuível:
expectNotAssignable<NonEmptyObject<T>>({})

//#region 🧪 Espera erro:
expectError<NonEmptyObject<T>>({})
expectError<NonEmptyObject<{req: any, opt?: any}>>({opt: 0}) // Mantém propriedades obrigatórias.

//#region 🧪 Genéricos:
expectType<NonEmptyObject<object>>(never)
expectType<NonEmptyObject<any>>(never)
expectType<NonEmptyObject<never>>(never)
