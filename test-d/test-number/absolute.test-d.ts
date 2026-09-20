import { expectType } from "tsd"
import type { Absolute } from "../../src"

// expectType<Absolute<>>()

const number = 0 as number
const bigint = 0n as bigint
const never = undefined as never

//🧪 Inteiro:
expectType<Absolute<-5>>(5)
expectType<Absolute<-0>>(0)
expectType<Absolute<2>>(2)
expectType<Absolute<-100000>>(100000)

//🧪 Float:
expectType<Absolute<-.9>>(0.9)
expectType<Absolute<-1.5>>(1.5)
expectType<Absolute<-1.0>>(1)
expectType<Absolute<-56.0098654>>(56.0098654)

//🧪 Bigint:
expectType<Absolute<-23n>>(23n)
expectType<Absolute<-0n>>(0n)
expectType<Absolute<0n>>(0n)
expectType<Absolute<-9n>>(9n)

//🧪 genéricos number
expectType<Absolute<bigint>>(bigint)
expectType<Absolute<number>>(number)

//🧪 any e never:
expectType<Absolute<any>>(never)
expectType<Absolute<never>>(never)