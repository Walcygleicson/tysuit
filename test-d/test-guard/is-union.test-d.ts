import {expectType} from 'tsd'
import type { IsUnion } from "../../src"

//#region 🧪 Verdadeiro:
expectType<IsUnion<number | string>>(true)
expectType<IsUnion<string | 1>>(true)
expectType<IsUnion<object | []>>(true)
expectType<IsUnion<[] | readonly []>>(true)
expectType<IsUnion<[any] | any[]>>(true)
expectType<IsUnion<{} | []>>(true)
expectType<IsUnion<`hello${string}` | `hello${number}`>>(true)
expectType<IsUnion<number | null | string | 2 | void>>(true)

//#region 🧪 Falso - União colapsada:
expectType<IsUnion<unknown | string>>(false) // colapsa para unknown
expectType<IsUnion<unknown[] | Array<unknown>>>(false) // colpasa para unknown[]
expectType<IsUnion<`hello${string}` | `hello${any}`>>(false); // colapsa para `hello${any}`
expectType<IsUnion<string | number | any>>(false) // colapsa para any
expectType<IsUnion<number[] | [...number[]]>>(false) // colapsa para number[]
expectType<IsUnion<object | {}>>(false)
expectType<IsUnion<number>>(false)
expectType<IsUnion<never>>(false)
expectType<IsUnion<any>>(false)
