import {expectType} from 'tsd'
import type { Integer } from "../../src"

const never = undefined as never

//#region 🧪 Inteiros:
expectType<Integer<123>>(123)
expectType<Integer<-123>>(-123)
expectType<Integer<-0>>(-0)
expectType<Integer<0.0>>(0)

//#region 🧪 Float:
expectType<Integer<1.2>>(never)
expectType<Integer<-1.2>>(never)

//#region 🧪 União:
expectType<Integer<13 | 22>>(13 as 13 | 22)
expectType<Integer<13 | 22>>(22 as 13 | 22)
expectType<Integer<13 | 22 | never>>(13 as 13 | 22)
expectType<Integer<13 | 22 | 1.5>>(never)
expectType<Integer<13 | 22 | number>>(never)
expectType<Integer<13 | 22 | any>>(never)

//#region 🧪 Não lietrais:
expectType<Integer<number>>(never)
expectType<Integer<any>>(never)
expectType<Integer<never>>(never)