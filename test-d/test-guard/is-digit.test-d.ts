import {expectType} from 'tsd'
import type { IsDigit } from "../../src"

//#region 🧪 Verdadeiro:
expectType<IsDigit<"1">>(true)
expectType<IsDigit<"0">>(true)
expectType<IsDigit<"0000">>(true)
expectType<IsDigit<"123">>(true)

//#region 🧪 Falso:
expectType<IsDigit<"">>(false)
expectType<IsDigit<"12a">>(false)
expectType<IsDigit<" ">>(false)
expectType<IsDigit<" 1">>(false)
expectType<IsDigit<"1 ">>(false)
expectType<IsDigit<" 1 ">>(false)
expectType<IsDigit<"1.1">>(false)
expectType<IsDigit<"-1">>(false)
expectType<IsDigit<"1 2">>(false)
expectType<IsDigit<`1${number}`>>(false)
expectType<IsDigit<`1${string}`>>(false)
expectType<IsDigit<`${any}`>>(false)

//#region 🧪 Não literais:
expectType<IsDigit<string>>(false)
expectType<IsDigit<never>>(false)
expectType<IsDigit<any>>(false)