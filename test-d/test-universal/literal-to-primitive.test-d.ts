import { expectType, expectNotType } from 'tsd'
import type { LiteralToPrimitive } from "../../src"
import {bigint, boolean, number, string, symbol, object, _void, unknown, never, any} from "../const"

//#region 🧪 string:
expectType<LiteralToPrimitive<"hello">>(string)

//#region 🧪 number:
expectType<LiteralToPrimitive<123>>(number)
expectType<LiteralToPrimitive<1e999>>(number)

//#region 🧪 symbol:
const sym = Symbol()
expectType<LiteralToPrimitive<typeof sym>>(symbol)

//#region 🧪 bigint:
expectType<LiteralToPrimitive<12n>>(bigint)

//#region 🧪 boolean:
expectType<LiteralToPrimitive<true>>(boolean)

//#region 🧪 object:
expectType<LiteralToPrimitive<{ a: any }>>({a: any})
expectType<LiteralToPrimitive<Set<unknown>>>(new Set())
expectType<LiteralToPrimitive<Date>>(new Date)
expectType<LiteralToPrimitive<(a: number, b: string)=> "foo">>((a: number, b: string) => "foo")

 
//#region 🧪 null:
expectType<LiteralToPrimitive<null>>(null)

//#region 🧪 undefined:
expectType<LiteralToPrimitive<undefined>>(undefined)

//#region 🧪 void:
expectType<LiteralToPrimitive<void>>(_void)

//#region 🧪 unknown:
expectType<LiteralToPrimitive<unknown>>(unknown)

//#region 🧪 never:
expectType<LiteralToPrimitive<never>>(never)

//#region 🧪 any:
expectType<LiteralToPrimitive<any>>(any)

//#region 🧪 União:
expectType<LiteralToPrimitive<1 | "a">>(string as number | string)