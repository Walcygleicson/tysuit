import {expectType} from 'tsd'
import type { IsStringLiteral } from "../../src"

//#region 🧪 Verdadeiro:
expectType<IsStringLiteral<"hello">>(true)
expectType<IsStringLiteral<"">>(true)
expectType<IsStringLiteral<" ">>(true)
expectType<IsStringLiteral<`hello-${null}`>>(true) // hello-null

//#region 🧪 Verdadeiro - União:
expectType<IsStringLiteral<"hello" | "world">>(true)
expectType<IsStringLiteral<"a" | "b" | "c">>(true)
expectType<IsStringLiteral<`hello-${"world" | "day"}`>>(true) // hello-world | hello-day

//#region 🧪 Falso:
expectType<IsStringLiteral<`hello${string}`>>(false)
expectType<IsStringLiteral<`hello${any}`>>(false)
expectType<IsStringLiteral<`hello${never}`>>(false)
expectType<IsStringLiteral<`hello${number}`>>(false)
expectType<IsStringLiteral<"hello" | any>>(false)

//#region 🧪 Falso - União:
expectType<IsStringLiteral<"hello" | string>>(false)
expectType<IsStringLiteral<string | "a" | "b">>(false)
expectType<IsStringLiteral<"a" | any>>(false)
expectType<IsStringLiteral<"a" | `a${any}`>>(false)
expectType<IsStringLiteral<`hello${"world" | any}`>>(false)
expectType<IsStringLiteral<`hello${'world' | string}`>>(false)


//#region 🧪 Genéricos:
expectType<IsStringLiteral<any>>(false)
expectType<IsStringLiteral<string>>(false)
expectType<IsStringLiteral<never>>(false)
