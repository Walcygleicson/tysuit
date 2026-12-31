import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { LastMember } from '../index'

// #region 🧪 Padrão:
expectType<1>(T as LastMember<0 | 1>)
expectType<{ c: any }>(T as LastMember<{ a: any } | { b: any } | { c: any }>)

//#region 🧪 Intersecção:
expectType<{a: 1} & {b: 2}>(T as LastMember<{a: 1} & {b: 2}>)

// #region 🧪 União de membro único:
expectType<string>(T as LastMember<string>)

// #region 🧪 Caso de 'boolean':
expectType<true>(T as LastMember<boolean>)

// #region 🧪 Caso de 'any':
expectType<any>(T as LastMember<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as LastMember<never>)

// #region 🧪 Caso de 'unknown':
expectType<unknown>(T as LastMember<unknown>)

// #region 🧪 Caso de 'void':
expectType<void>(T as LastMember<void>)

// #region 🧪 Espera erro:
