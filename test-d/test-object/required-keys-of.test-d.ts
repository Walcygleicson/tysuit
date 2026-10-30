import {expectType} from 'tsd'
import type { RequiredKeysOf } from "../../src"
import { number, any, never } from '../const'

expectType<RequiredKeysOf<{ a: any, b?: any, readonly c: any }>>('a' as "a" | "c")
expectType<RequiredKeysOf<{ readonly a?: any, b: any }>>("b")

//#region 🧪 União:
expectType<RequiredKeysOf<{ a: any, b?: any } | { c: any, d?: any }>>("c" as "a" | "c")

//#region 🧪 Chave numérica:
expectType<RequiredKeysOf<{ 0: any, 1?: any, a: any }>>(0 as 0 | "a")
expectType<RequiredKeysOf<{ [x: number]: any, a: any }>>(number as number | "a")

//#region 🧪 Objeto vazio:
expectType<RequiredKeysOf<{}>>(never)

//#region 🧪 any e never:
expectType<RequiredKeysOf<any>>(any)
expectType<RequiredKeysOf<never>>(never)