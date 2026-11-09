import { expectType} from "tsd"
import type { BuildTuple } from "../../src"
import {string, number, never} from "../const"

//#region 🧪 Tupla de comprimento fixo:
expectType<BuildTuple<3, string>>([string, string, string])
expectType<BuildTuple<0, string>>([])
expectType<BuildTuple<2, BuildTuple<3, number>>>([[number, number, number], [number, number, number]] as [[number, number, number], [number, number, number]])

//#region 🧪 Elemento opcional:
expectType<BuildTuple<2, [0, 1?]>>([[0, undefined], [0, undefined]] as [[0, 1?], [0, 1?]])

// #region 🧪 União de tipo dos elementos:
expectType<BuildTuple<2, (string | number)>>([string, number] as [string | number, string | number])
expectType<BuildTuple<2, (string | number)>>([number, string] as [string | number, string | number])

//#region 🧪 União de literal de comprimento:
expectType<BuildTuple<1 | 2, string>>([string] as [string] | [string, string])

//#region 🧪 Readonly:
expectType<BuildTuple<2, readonly string[]>>([[string], [string]] as [readonly string[], readonly string[]])

//#region 🧪 Caso de any:
expectType<BuildTuple<any, string>>([string] as string[])

//#region 🧪 Caso de never:
expectType<BuildTuple<never, string>>(never)

//#region 🧪 Comprimento indefinido:
expectType<BuildTuple<number, string>>([string] as string[])