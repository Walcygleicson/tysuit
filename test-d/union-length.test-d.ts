import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { UnionLength } from '../index'

// #region 🧪 Padrão:
expectType<3>(T as UnionLength<string | number | symbol>)
expectType<3>(T as UnionLength<0 | 1 | 2>)
expectType<3>(T as UnionLength<0 | 0 | 1 | 2 | 2>)

// #region 🧪 União de membro único:
expectType<1>(T as UnionLength<string>)

// #region 🧪 Caso de 'boolean':
expectType<2>(T as UnionLength<boolean>)

// #region 🧪 Caso de 'any':
expectType<1>(T as UnionLength<any>)

// #region 🧪 Caso de 'never':
expectType<0>(T as UnionLength<never>)

// #region 🧪 Caso de 'unknown':
expectType<1>(T as UnionLength<unknown>)

// #region 🧪 Caso de 'void':
expectType<1>(T as UnionLength<void>)