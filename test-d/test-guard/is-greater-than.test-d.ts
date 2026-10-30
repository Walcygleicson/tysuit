import {expectType} from 'tsd'
import type { IsGreaterThan } from "../../src"

//#region 🧪 Verdadeiro:
expectType<IsGreaterThan<9, 1>>(true)
expectType<IsGreaterThan<100, 50>>(true)
expectType<IsGreaterThan<1, -1>>(true)
expectType<IsGreaterThan<2, 1.5>>(true)
expectType<IsGreaterThan<1.5, -1>>(true)
expectType<IsGreaterThan<-1, -5>>(true)
expectType<IsGreaterThan<-1.1, -1.5>>(true)
expectType<IsGreaterThan<-0, -1>>(true)

//#region 🧪 Falso:
expectType<IsGreaterThan<0, 0>>(false)
expectType<IsGreaterThan<0, 5.5>>(false)
expectType<IsGreaterThan<-10, -1>>(false)
expectType<IsGreaterThan<-0, 0>>(false)
expectType<IsGreaterThan<0, -0>>(false)

//#region 🧪 Não literais:
expectType<IsGreaterThan<number, number>>(false)
expectType<IsGreaterThan<1, number>>(false)
expectType<IsGreaterThan<number, 1>>(false)
expectType<IsGreaterThan<1, any>>(false)
expectType<IsGreaterThan<never, never>>(false)
expectType<IsGreaterThan<1, never>>(false)