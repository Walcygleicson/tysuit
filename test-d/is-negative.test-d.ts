import { expectType } from "tsd"
import type { IsNegative } from "../src"

// expectType<IsNegative<>>()

expectType<IsNegative<-1>>(true)
expectType<IsNegative<-1.5>>(true)
expectType<IsNegative<-0.99>>(true)

expectType<IsNegative<-0>>(false)
expectType<IsNegative<4>>(false)
expectType<IsNegative<1.5>>(false)

// Bigint
expectType<IsNegative<-7n>>(true)

expectType<IsNegative<8n>>(false)
expectType<IsNegative<-0n>>(false)

// ⚠️
expectType<IsNegative<number>>(false)
expectType<IsNegative<bigint>>(false)