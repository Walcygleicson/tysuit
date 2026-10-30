import {expectType} from 'tsd'
import type { ToNegative } from "../../src"

const number = 0 as number;
const never = undefined as never

//#region 🧪 Positivo:
expectType<ToNegative<1>>(-1)
expectType<ToNegative<1.5>>(-1.5)

//#region 🧪 Negativo - Não altera:
expectType<ToNegative<-1>>(-1)
expectType<ToNegative<-1.5>>(-1.5)

//#region 🧪⚠️ Caso de -0/0 retorna 0:
expectType<ToNegative<-0.0>>(0)

//#region 🧪 União:
expectType<ToNegative<1 | 2>>(-1 as -1 | -2)
expectType<ToNegative<1 | 2>>(-2 as -1 | -2)
expectType<ToNegative<-1 | 1>>(-1)
expectType<ToNegative<-1 | 2>>(-2 as -1 | -2)
expectType<ToNegative<1 | never>>(-1)
expectType<ToNegative<1 | number>>(number)
expectType<ToNegative<1 | any>>(never)
expectType<ToNegative<-1 | any>>(never)


//#region 🧪 Não lietrais:
expectType<ToNegative<number>>(number)
expectType<ToNegative<any>>(never)
expectType<ToNegative<never>>(never)

