import {expectType} from 'tsd'
import type { IsNumberLiteral } from "../../src"

//#region 🧪 Verdadeiro:
expectType<IsNumberLiteral<1>>(true)
expectType<IsNumberLiteral<1.1>>(true)
expectType<IsNumberLiteral<-1>>(true)
expectType<IsNumberLiteral<1e999>>(true)
expectType<IsNumberLiteral<0x12>>(true)
expectType<IsNumberLiteral<1_0>>(true)

//#region 🧪 Verdadeiro União:
expectType<IsNumberLiteral<1 | 2 | 3>>(true)
expectType<IsNumberLiteral<1 | -1>>(true)
expectType<IsNumberLiteral<1 | 1.0>>(true)

//#region 🧪 Falso - Não literais:
expectType<IsNumberLiteral<number>>(false)
expectType<IsNumberLiteral<any>>(false)
expectType<IsNumberLiteral<never>>(false)

//#region 🧪 Falso - União:
expectType<IsNumberLiteral<1 | 2 | number>>(false)
expectType<IsNumberLiteral<number | any>>(false)
expectType<IsNumberLiteral<any | never | 1>>(false)