import {expectType} from 'tsd'
import type { ToInteger } from "../../src"

//#region 🧪 Deve retornar um literal numérico:
expectType<ToInteger<1.5>>(1)
expectType<ToInteger<-1.5>>(-1)
expectType<ToInteger<1.0>>(1)
expectType<ToInteger<0xb0>>(176)
expectType<ToInteger<-0>>(0)
expectType<ToInteger<0.0>>(0)
expectType<ToInteger<-0.0>>(0)
expectType<ToInteger<-0.00001>>(0)
expectType<ToInteger<123.5>>(123)

//#region 🧪 Genérico number:
const number = 0 as number
expectType<ToInteger<number>>(number)

//#region 🧪 Deve retornar never:
const never = undefined as never
expectType<ToInteger<never>>(never)
expectType<ToInteger<any>>(never)

