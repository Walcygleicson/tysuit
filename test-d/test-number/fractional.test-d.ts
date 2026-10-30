import {expectType} from 'tsd'
import type { Fractional } from "../../src"

//#region 🧪 Number como entrada:
expectType<Fractional<1.1>>("1")
expectType<Fractional<0.0>>("0")
expectType<Fractional<0.001>>("001")
expectType<Fractional<-0.002>>("002")
expectType<Fractional<.01>>("01")

//#region 🧪 Sem parte fracionária string e number:
expectType<Fractional<123>>("0")
expectType<Fractional<-123>>("0")
expectType<Fractional<0>>("0")
expectType<Fractional<-0>>("0")

//#region 🧪 Não literais:
const string = "" as string
const never = undefined as never
expectType<Fractional<number>>(string)
expectType<Fractional<any>>(never)
expectType<Fractional<never>>(never)