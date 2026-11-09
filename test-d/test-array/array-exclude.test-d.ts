import {expectType} from 'tsd'
import type { ArrayExclude } from "../../src"
import {never, string} from "../const"

type Numbers = [0, 1, 2, 3]
type Letters = ["a", "b", "c"]

//#region 🧪 Remover literal:
expectType<ArrayExclude<Numbers, 1>>([0, 2, 3])
expectType<ArrayExclude<Numbers, 1 | 2>>([0, 3])
expectType<ArrayExclude<Numbers, 0 | 1 | 2 | 3>>([])

//#region 🧪 Tudo é excluído:
expectType<ArrayExclude<Numbers, number>>([]) // Remove todos os numbers
expectType<ArrayExclude<Numbers, any>>([])
expectType<ArrayExclude<Numbers, unknown>>([])

//#region 🧪 Elemento opcional:
expectType<ArrayExclude<[0, 1?, 2?], 0>>([1, 2] as [1?, 2?])
expectType<ArrayExclude<[0, 1?, 2?], 2>>([0, 1] as [0, 1?])

//#region 🧪 Elemento rest:
expectType<ArrayExclude<[0, ...string[]], 0>>([string] as string[])
expectType<ArrayExclude<[0, ...string[]], string>>([0])
expectType<ArrayExclude<[0, ...(1 | 2 | 3)[]], 3>>([0] as [0, ...(1 | 2)[]])

//#region 🧪 Remover genérico:
expectType<ArrayExclude<[0, 1, "a", "b"], string>>([0, 1])
expectType<ArrayExclude<Numbers, never>>([0, 1, 2, 3]) // never não exclui nada

//#region 🧪 União de arrays:
expectType<ArrayExclude<Numbers | Letters, number>>([] as [] | Letters)
expectType<ArrayExclude<Numbers | Letters, number>>(["a", "b", "c"] as [] | Letters);
expectType<ArrayExclude<["a" | "b", 1 | 2, 3], "a">>(["b", 1, 3] as ["b", 1 | 2, 3])

//#region 🧪 any:
expectType<ArrayExclude<any, string>>([] as any[])
expectType<ArrayExclude<any, never>>([] as any[])
expectType<ArrayExclude<any, any>>([])
expectType<ArrayExclude<any, unknown>>([])

//#region 🧪 never:
expectType<ArrayExclude<never, string>>(never)
expectType<ArrayExclude<never, never>>(never)
expectType<ArrayExclude<never, any>>(never)