import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { UnionToIntersection } from '../index'

// #region 🧪 Padrão:
expectType<{ a?: number } & { readonly b: string }>(T as UnionToIntersection<{ a?: number } | { readonly b: string }>)
expectType<{ a: 0 } & { b: 1 } & { c: 2 }>(T as UnionToIntersection<{ a: 0 } | { b: 1 } & { c: 2 }>)
expectType<string>(T as UnionToIntersection<string | {}>)
expectType<never>(T as UnionToIntersection<{ a: 1 } | { a: 2 }>)

// #region 🧪 União de membro único:
expectType<{ a: 1 }>(T as UnionToIntersection<{ a: 1 }>)
expectType<string>(T as UnionToIntersection<string>)

//#region 🧪 União:
expectType<never>(T as UnionToIntersection<string | number>)

// #region 🧪 Caso de 'boolean':
expectType<never>(T as UnionToIntersection<boolean>)

// #region 🧪 Caso de 'any':
expectType<any>(T as UnionToIntersection<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as UnionToIntersection<never>)

// #region 🧪 Caso de 'unknown':
expectType<unknown>(T as UnionToIntersection<unknown>)

// #region 🧪 Caso de 'void':
expectType<void>(T as UnionToIntersection<void>)