import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { IsEitherNever } from '../index'

// #region 🧪 Padrão:
expectType<false>(T as IsEitherNever<any, string>)
expectType<false>(T as IsEitherNever<any, unknown>)
expectType<false>(T as IsEitherNever<void, unknown>)
expectType<true>(T as IsEitherNever<never, any>)
expectType<true>(T as IsEitherNever<never, never>)
expectType<true>(T as IsEitherNever<void, never>)

// #region 🧪 União:
expectType<false>(T as IsEitherNever<any, never | string>) // O 'never' da união é absolvido

// #region 🧪 Caso de 'boolean':
expectType<false>(T as IsEitherNever<boolean, any>)