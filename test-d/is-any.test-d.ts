import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { IsAny } from '../index'

// #region 🧪 Padrão:
expectType<true>(T as IsAny<any>)
expectType<false>(T as IsAny<never>)
expectType<false>(T as IsAny<unknown>)
expectType<false>(T as IsAny<void>)
expectType<false>(T as IsAny<any[]>)
expectType<false>(T as IsAny<string>)