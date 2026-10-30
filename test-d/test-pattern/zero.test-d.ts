import {expectType, expectNotType} from 'tsd'
import type { Zero } from "../../src"

expectType<Zero>(0 as Zero)
expectType<Zero>(0n as Zero)
expectType<Zero>(-0 as Zero)
expectType<Zero>(0.0 as Zero)
expectType<Zero>(-0n as Zero)

const number = 0 as number
const bigint = 0n as bigint
expectNotType<Zero>(1)
expectNotType<Zero>(1n)
expectNotType<Zero>(number)
expectNotType<Zero>(bigint);
