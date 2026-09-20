import { expectType } from 'tsd'
import type {IsReadonlyArray} from '../../src'

// expectType<IsReadonlyArray<>>()

// 🧪 Não readonly:
expectType<IsReadonlyArray<["foo", "bar"]>>(false)
expectType<IsReadonlyArray<any[]>>(false)
expectType<IsReadonlyArray<[]>>(false)
expectType<IsReadonlyArray<[never, ...any[]]>>(false)
expectType<IsReadonlyArray<never[]>>(false)
expectType<IsReadonlyArray<(readonly any[])[]>>(false)

// 🧪 Readonly:
expectType<IsReadonlyArray<readonly ["foo", "bar"]>>(true)
expectType<IsReadonlyArray<readonly any[]>>(true)
expectType<IsReadonlyArray<readonly []>>(true)
expectType<IsReadonlyArray<readonly [never, ...any[]]>>(true)
expectType<IsReadonlyArray<readonly never[]>>(true)

//🧪 Caso de any e never:
expectType<IsReadonlyArray<never>>(false)
expectType<IsReadonlyArray<any>>(false)