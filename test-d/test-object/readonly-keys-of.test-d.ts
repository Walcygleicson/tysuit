import {expectType} from 'tsd'
import type { ReadonlyKeysOf } from "../../src"
import { any, never, number } from '../const'

expectType<ReadonlyKeysOf<{a: any, readonly b?: any}>>("b")
expectType<ReadonlyKeysOf<{a: any, readonly b?: any, readonly c: any}>>("c" as "b" | "c")
expectType<ReadonlyKeysOf<{ a: any, readonly b?: any, readonly c: any }>>("b" as "b" | "c")

//#region 🧪 União:
expectType<ReadonlyKeysOf<{ readonly a: any } | { readonly b: any }>>("a" as "a" | "b")
expectType<ReadonlyKeysOf<{readonly a: any} | {}>>("a")

//#region 🧪 Objeto com chave numérica:
expectType<ReadonlyKeysOf<{ readonly [x: number]: any, readonly a: any }>>(number as number | "a")
expectType<ReadonlyKeysOf<{ readonly 1: any, readonly a: any }>>(1 as 1 | "a")

//#region 🧪 Sem chaves readonly:
expectType<ReadonlyKeysOf<{a: any, b?: any}>>(never)

//#region 🧪 Objeto vazio:
expectType<ReadonlyKeysOf<{}>>(never)

//#region 🧪 Record<>:
expectType<ReadonlyKeysOf<Record<string, any>>>(never)

//#region 🧪 any e never:
expectType<ReadonlyKeysOf<any>>(any)
expectType<ReadonlyKeysOf<never>>(never)