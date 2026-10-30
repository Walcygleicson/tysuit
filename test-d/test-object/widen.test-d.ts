import { expectType } from 'tsd'
import type { Widen } from "../../src"
import { string, number, any, never, symbol, object} from "../const"

//#region 🧪 Valores literais:
expectType<Widen<{ a: "hello", b: number }>>({ a: string, b: number })

//#region 🧪 Valores não literais:
expectType<Widen<{ a: string[], b: { foo: 2 } }>>({ a: [string], b: { foo: 2 } })

//#region 🧪 Propriedade readonly:
expectType<Widen<{ readonly a: 2 }>>({ a: number } as { readonly a: number })

//#region 🧪 Propriedade opcional:
expectType<Widen<{ readonly a?: 2 }>>({ a: number } as { readonly a?: number })

//#region 🧪 Chave simbólica:
expectType<Widen<{ a: 123, [symbol]: "b" }>>({ a: number, [symbol]: string })

//#region 🧪 Chave numérica:
expectType<Widen<{0: 123, 1: "foo", a: "bar"}>>({0: number, 1: string, a: string})

//#region 🧪 Objeto vazio:
expectType<Widen<{}>>({})

//#region 🧪 Caso de genérico object:
expectType<Widen<object>>(object)

//#region 🧪 Caso de any:
expectType<Widen<any>>(any)

//#region 🧪 Caso de never:
expectType<Widen<never>>(never)

//#region 🧪 Caso de array:
expectType<Widen<[1, "foo"]>>([number, string])

//#region 🧪 União de objetos:
expectType<Widen<{a: 1} | {b: "foo"}>>({b: string} as {a: number} | {b: string})