import {expectType, expectNotType} from 'tsd'
import type { ArrayIndices } from "../../src"
import {number, never} from "../const"

//#region 🧪 Tupla de tamanho fixo:
expectType<ArrayIndices<[string, number]>>(0 as 0 | 1)
expectType<ArrayIndices<[0, 1, 2]>>(2 as 0 | 1 | 2)
// not type:
expectNotType<ArrayIndices<[0, 1, 2]>>(3)

//#region 🧪 Tupla de tamanho conhecido, com elementos opcionais:
expectType<ArrayIndices<[string, number?]>>(0 as 0 | 1)
expectType<ArrayIndices<[string, number?]>>(1 as 0 | 1)

//#region 🧪 Tupla de tamanho infinito:
expectType<ArrayIndices<[string, ...number[]]>>(number)
expectType<ArrayIndices<[string?, ...number[]]>>(number)
// not type:
expectNotType<ArrayIndices<[string, ...number[]]>>(1)

//#region 🧪 Array genérico:
expectType<ArrayIndices<string[]>>(number)
expectType<ArrayIndices<unknown[]>>(number)

//#region 🧪 Caso de any:
expectType<ArrayIndices<any>>(number)

//#region 🧪 União de tipos:
type U = [1, 2] | ["a", "b", "c"];

expectType<ArrayIndices<U>>(2 as 0 | 1 | 2)
expectType<ArrayIndices<[0, 1] | string[]>>(number) // (0 | 1 | number) colapsa para number.
// not type:
expectNotType<ArrayIndices<U>>(3)

//#region 🧪 Deve retornar never:
expectType<ArrayIndices<[]>>(never)
expectType<ArrayIndices<never>>(never)