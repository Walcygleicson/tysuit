import {expectType} from 'tsd'
import type { IsInteger } from "../../src"

//#region 🧪 Verdadeiro:
expectType<IsInteger<1>>(true)
expectType<IsInteger<-1>>(true)
expectType<IsInteger<999999>>(true)
expectType<IsInteger<0>>(true)
expectType<IsInteger<-0>>(true)
expectType<IsInteger<0.0>>(true) // 0

//#region 🧪 Verdadeiro - União:
expectType<IsInteger<1 | -1>>(true)
expectType<IsInteger<1 | 2 | 3 | -1>>(true)
expectType<IsInteger<1 | never>>(true) // O membro never nunca deve acontecer, logo só existirá o literal 1

//#region 🧪 Falso -União:
expectType<IsInteger<1 | 1.1>>(false)
expectType<IsInteger<1 | number>>(false)
expectType<IsInteger<1 | any>>(false)

//#region 🧪 Falso:
expectType<IsInteger<1.1>>(false)
expectType<IsInteger<0.1>>(false)
expectType<IsInteger<-1.1>>(false)

//#region 🧪 Não literais:
expectType<IsInteger<number>>(false)
expectType<IsInteger<any>>(false)
expectType<IsInteger<never>>(false)
