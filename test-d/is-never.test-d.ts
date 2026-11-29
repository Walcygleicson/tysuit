import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { IsNever } from '../index'

// #region 🧪 Padrão:
expectType<true>(T as IsNever<never>)
expectType<false>(T as IsNever<any>)
expectType<false>(T as IsNever<unknown>)
expectType<false>(T as IsNever<void>)
expectType<false>(T as IsNever<never[]>)
expectType<false>(T as IsNever<string>)
expectType<false>(T as IsNever<never | string | never[]>)