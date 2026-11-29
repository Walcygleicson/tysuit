import { expectType } from 'tsd'
import { T, SYM } from './test-helpers'
import type { LiteralToPrimitive } from '../index'

//#region 🧪 Literal:
expectType<string>(T as LiteralToPrimitive<"hello">)
expectType<number>(T as LiteralToPrimitive<123>)
expectType<bigint>(T as LiteralToPrimitive<123n>)
expectType<symbol>(T as LiteralToPrimitive<typeof SYM>)
expectType<boolean>(T as LiteralToPrimitive<true>)
expectType<boolean>(T as LiteralToPrimitive<false>)

//#region 🧪 União de literais:
expectType<string>(T as LiteralToPrimitive<"a" | "b">)
expectType<string | number>(T as LiteralToPrimitive<"a" | 1>)

//#region 🧪  Não literal:
expectType<{ a: "foo" }>(T as LiteralToPrimitive<{ a: "foo" }>)
expectType<object>(T as LiteralToPrimitive<object>)
expectType<string[]>(T as LiteralToPrimitive<string[]>)
expectType<[0, 1, 2]>(T as LiteralToPrimitive<[0, 1, 2]>)
expectType<() => void>(T as LiteralToPrimitive<() => void>)
expectType<undefined>(T as LiteralToPrimitive<undefined>)
expectType<boolean>(T as LiteralToPrimitive<boolean>)
expectType<null>(T as LiteralToPrimitive<null>)
expectType<string>(T as LiteralToPrimitive<string>)