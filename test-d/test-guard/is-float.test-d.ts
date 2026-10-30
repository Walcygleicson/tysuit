import {expectType} from 'tsd'
import type { IsFloat } from "../../src"

//#region 🧪 Verdadeiro:
expectType<IsFloat<1.5>>(true)
expectType<IsFloat<-1.9999>>(true)
expectType<IsFloat<0.1>>(true)

//#region 🧪 Verdadeiro - União:
expectType<IsFloat<1.5 | 0.1>>(true)
expectType<IsFloat<1.5 | never>>(true)

//#region 🧪 Falso:
expectType<IsFloat<1>>(false)
expectType<IsFloat<1.0>>(false)
expectType<IsFloat<-1234>>(false)
expectType<IsFloat<0>>(false)

//#region 🧪 Falso - União:
expectType<IsFloat<1.5 | 2>>(false)
expectType<IsFloat<1.5 | number>>(false)
expectType<IsFloat<1.5 | any>>(false)

//#region 🧪 Não literais:
expectType<IsFloat<number>>(false)
expectType<IsFloat<any>>(false)
expectType<IsFloat<never>>(false)