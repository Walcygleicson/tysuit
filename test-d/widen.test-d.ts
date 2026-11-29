import { expectType } from 'tsd'
import {T, symbol} from "./test-helpers"
import type { Widen } from "../index"

//#region 🧪 Valores literais:
expectType<{a: string, b: number, c: boolean}>(T as Widen<{a: "foo", b: 123, c: true}>)

//#region 🧪 Valores não literais:
expectType<{a: string[], b: {x: 1}, c: boolean}>(T as Widen<{a: string[], b: {x: 1}, c: boolean}>)

//#region 🧪 Propriedade readonly:
expectType<{ readonly a: string}>(T as Widen<{ readonly a: "foo"}>)

//#region 🧪 Propriedade opcional:
expectType<{ readonly a?: number}>(T as Widen<{ readonly a?: 1 | 2 | 3}>)

//#region 🧪 Chave simbólica:
expectType<{[symbol]: number}>(T as Widen<{[symbol]: 123}>)

//#region 🧪 Chave numérica:
expectType<{0: number, 1: string}>(T as Widen<{0: 123, 1: "foo"}>)

//#region 🧪 Objeto vazio:
expectType<{}>(T as Widen<{}>)

//#region 🧪 Genérico 'object':
expectType<object>(T as Widen<object>)

//#region 🧪 Caso de 'any':
expectType<any>(T as Widen<any>)

//#region 🧪 Caso de 'never':
expectType<never>(T as Widen<never>)

//#region 🧪 Caso de array:
expectType<[string, number, boolean, { a: any }]>(T as Widen<["foo", 12, true, { a: any }]>)

//#region 🧪 Preserva readonly array?:
expectType<readonly [string, number]>(T as Widen<readonly ["foo", 1]>)
expectType<readonly [number, readonly string[]]>(T as Widen<readonly[1, readonly[...string[]]]>)

//#region 🧪 União de objetos:
expectType<{a: string} | {b: number}>(T as Widen<{a: "foo"} | {b: 1}>)