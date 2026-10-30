import { expectType, expectNotType } from 'tsd'
import type { WidenDeep } from "../../src"
import { any, boolean, never, number, object, string, symbol, unknown } from '../const'
    

// #region 🧪 Valores literais:
expectType<WidenDeep<{a: 1, b: {foo: "hello", bar: {x: "world"}}}>>({a: number, b: {foo: string, bar: {x: string}}})

// #region 🧪 Valores não literais:
expectType<WidenDeep<{a: boolean, b: unknown, c: ()=> any}>>({a: boolean, b: unknown, c: (): any =>{}})

// #region 🧪 Propriedade readonly:
expectType<WidenDeep<{readonly a: {readonly b: 1}}>>({a: {b: number}} as { readonly a: {readonly b: number}})

// #region 🧪 Propriedade opcional:
expectType<WidenDeep<{ a?: { b?: 1} }>>({a: {b: number}} as {a?: {b?: number}})

// #region 🧪 Chave simbólica:
expectType<WidenDeep<{a: {[symbol]: 1}}>>({a: {[symbol]: number}})

// #region 🧪 Chave numércia:
expectType<WidenDeep<{0: {1: 1}}>>({0: {1: number}})

// #region 🧪 Objeto vazio:
expectType<WidenDeep<{}>>({})

// #region 🧪 União de objetos:
expectType<WidenDeep<{a: {b: 1}} | {x: {y: "foo"}}>>({x: {y: string}} as {a: {b: number}} | {x: {y: string}})

// #region 🧪 Caso de array:
expectType<WidenDeep<[1, ["foo"]]>>([number, [string]])
expectType<WidenDeep<string[]>>([string] as string[])
expectType<WidenDeep<[1, "foo"?]>>([number, undefined] as [number, string?])
expectType<WidenDeep<[1, ...("a" | "b")[]]>>([number, ...[string]])
expectType<WidenDeep<{a: [1, {b: "foo"}]}>>({a: [number, {b: string}]})

// #region 🧪 Genérico <object>:
expectType<WidenDeep<object>>(object)

// #region 🧪 Caso de any:
expectType<WidenDeep<any>>(any)

// #region 🧪 Caso de never:
expectType<WidenDeep<never>>(never)

// #region 🧪 Caso de unknown:
expectType<WidenDeep<unknown>>(unknown)
