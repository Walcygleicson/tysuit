import {expectNotType, expectType} from 'tsd'
import type { ExcludeStrict } from "../../src"

const any = undefined as any
const number = 0 as number
const never = undefined as never

type T = "a" | "b" | number;
type O = { a: "a", b: "b" } | { a: 1, b: 2 };

//#region 🧪 Exclui tipo estritamente igual:
expectType<ExcludeStrict<T, "b">>("a" as "a" | number)
expectType<ExcludeStrict<O, { a: 1, b: 2 }>>({ a: 'a', b: "b" })

//#region 🧪 Propriedade opcional:
expectType<ExcludeStrict<1 | { a?: true }, { a: true }>>({ a: undefined } as 1 | { a?: true }) // Nada a excluir pois {a? true} não é igual a {a: true}

//#region 🧪 Propriedade readonly:
expectType<ExcludeStrict<1 | {readonly a: true}, {a:true}>>({a: true} as 1 | {readonly a: true}) // Nada a excluir pois {readonly a: true} não é igual a {a: true}
expectNotType<ExcludeStrict<O, {a: 1, b: 2}>>({a: 1, b: 2})

//#region 🧪 Não exclui subtipos - Ao contrário de Exclude<T, U>:
expectType<ExcludeStrict<T, string>>("b" as T)

//#region 🧪 Caso de any:
expectType<ExcludeStrict<any, string>>(any)
expectType<ExcludeStrict<T, any>>("a" as T) // Não exclui nada pois nenhum tipo da união é estritamente igual a any.
expectType<ExcludeStrict<any, any>>(never)

//#region 🧪 Caso de never:
expectType<ExcludeStrict<never, string>>(never)
expectType<ExcludeStrict<T, never>>(1 as T) // Nada a excluir. Comportamento semelhante a Exclude nativo

//#region 🧪 Excluir união da união:
expectType<ExcludeStrict<T, "a" | "b">>(number)
expectType<ExcludeStrict<T, string | number>>("a" as "a" | "b")
