import { expectType } from "tsd"
import type { IsNegative } from "../../src"

// expectType<IsNegative<>>()

// 🧪 Inteiro:
expectType<IsNegative<-1>>(true)
expectType<IsNegative<-0>>(false)
expectType<IsNegative<4>>(false)

// 🧪 Float:
expectType<IsNegative<-1.5>>(true)
expectType<IsNegative<-0.99>>(true)
expectType<IsNegative<1.5>>(false)

// 🧪 Bigint:
expectType<IsNegative<-7n>>(true)
expectType<IsNegative<8n>>(false)
expectType<IsNegative<-0n>>(false)

// 🧪 Tipo genérico:
expectType<IsNegative<number>>(false)
expectType<IsNegative<bigint>>(false)
expectType<IsNegative<never>>(false)
expectType<IsNegative<any>>(false)