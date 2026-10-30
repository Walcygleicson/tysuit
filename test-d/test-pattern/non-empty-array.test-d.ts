import {expectAssignable, expectError, expectNotAssignable} from 'tsd'
import type { NonEmptyArray } from "../../src"

const never = undefined as never

//#region 🧪 Atribuível:
expectAssignable<NonEmptyArray>([1])
expectAssignable<NonEmptyArray>([1, true, "foo"])
expectAssignable<NonEmptyArray<string>>(["hello"])
expectAssignable<NonEmptyArray<number | string>>([1, "foo"])
expectAssignable<NonEmptyArray<any>>([1])
expectAssignable<NonEmptyArray<never>>([never])

//#region 🧪 Não atribuível:
expectNotAssignable<NonEmptyArray>([])
expectNotAssignable<NonEmptyArray<any>>([])

//#region 🧪 ❌ Espera erro:
expectError<NonEmptyArray>([])
expectError<NonEmptyArray<any>>([])
expectError<NonEmptyArray<string>>([1])
expectError<NonEmptyArray<string | number>>(["foo", 1, true])
