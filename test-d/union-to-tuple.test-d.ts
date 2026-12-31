import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { UnionToTuple } from '../index'

// #region 🧪 Padrão:
expectType<[0, 2, 1]>(T as UnionToTuple<0 | 1 | 2>)
expectType<[{ a: 0 }, { b: 1 }]>(T as UnionToTuple<{ a: 0 } | { b: 1 }>)
expectType<[string, number]>(T as UnionToTuple<string | number>)

// #region 🧪 União de membro único:
expectType<[string]>(T as UnionToTuple<string>)

// #region 🧪 Caso de 'boolean':
expectType<[false, true]>(T as UnionToTuple<boolean>)

// #region 🧪 Caso de 'any':
expectType<[any]>(T as UnionToTuple<any>)

// #region 🧪 Caso de 'never':
expectType<[]>(T as UnionToTuple<never>)

// #region 🧪 Caso de 'unknown':
expectType<[unknown]>(T as UnionToTuple<unknown>)

// #region 🧪 Caso de 'void':
expectType<[void]>(T as UnionToTuple<void>)