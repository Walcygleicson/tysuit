import {T, expectNotType, expectType } from './index'
import type { ExcludeExactly } from "../index"

const any = null as any
const never = null as never
const number = 0 as number

type T = "a" | "b" | number;
type O = { a: "a", b: "b" } | { a: 1, b: 2 };

//#region 🧪 Exclui tipo estritamente igual:
expectType<ExcludeExactly<T, "b">>("a" as "a" | number)
expectType<ExcludeExactly<O, { a: 1, b: 2 }>>({ a: 'a', b: "b" })

//#region 🧪 Propriedade opcional:
expectType<ExcludeExactly<1 | { a?: true }, { a: true }>>({ a: undefined } as 1 | { a?: true }) // Nada a excluir pois {a? true} não é igual a {a: true}

//#region 🧪 Propriedade readonly:
expectType<ExcludeExactly<1 | {readonly a: true}, {a:true}>>({a: true} as 1 | {readonly a: true}) // Nada a excluir pois {readonly a: true} não é igual a {a: true}
expectNotType<ExcludeExactly<O, {a: 1, b: 2}>>({a: 1, b: 2})

//#region 🧪 Não exclui subtipos - Ao contrário de Exclude<T, U>:
expectType<ExcludeExactly<T, string>>("b" as T)

//#region 🧪 Caso de any:
expectType<ExcludeExactly<any, string>>(any)
expectType<ExcludeExactly<T, any>>("a" as T) // Não exclui nada pois nenhum tipo da união é estritamente igual a any.
expectType<ExcludeExactly<any, any>>(never)

//#region 🧪 Caso de never:
expectType<ExcludeExactly<never, string>>(never)
expectType<ExcludeExactly<T, never>>(1 as T) // Nada a excluir. Comportamento semelhante a Exclude nativo

//#region 🧪 Excluir união da união:
expectType<ExcludeExactly<T, "a" | "b">>(number)
expectType<ExcludeExactly<T, string | number>>("a" as "a" | "b")
