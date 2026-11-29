import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { Difference } from '../index'

// #region 🧪 União de literais:
expectType<"b" | 0>(T as Difference<"a" | "b" | 1, "a" | 0 | 1>)

//#region 🧪 União de objetos literais:
expectType<{ b: number } | { b: string }>(T as Difference<{ a: any } | { b: number }, { a: any } | { b: string }>)
expectType<{ a: string } | { b: string }>(T as Difference<{ a: string } | 1, { b: string } | number>)
expectType<1 | "foo">(T as Difference<"foo" | [0, 1, 2], 1 | number[]>)
expectType<[0, 1, 2] | string[]>(T as Difference<1 | [0, 1, 2], 1 | string[]>)

//#region 🧪 União de genéricos:
expectType<string | boolean>(T as Difference<string | number, number | boolean>)
expectType<0 | 1>(T as Difference<"a" | 1, string | 0>)

//#region 🧪 A e B inteiramente iguais:
expectType<never>(T as Difference<"a" | 1, "a" | 1>)
expectType<never>(T as Difference<"a" | 1, string | number>)

//#region 🧪 A e B inteiramente diferentes:
expectType<"a" | 1 | "b" | 2>(T as Difference<"a" | 1, "b" | 2>)

// #region 🧪 Caso de any:
expectType<never>(T as Difference<string | number | true, any>)
expectType<never>(T as Difference<any, string | number>)
expectType<never>(T as Difference<any, any>)
    
// #region 🧪 Caso de never:
expectType<string | number>(T as Difference<string | number, never>)
expectType<string | number>(T as Difference<never, string | number>)
expectType<never>(T as Difference<never, never>)

//#region 🧪 Caso de 'any' contra 'never':
expectType<any>(T as Difference<any, never>)
expectType<any>(T as Difference<never, any>)

//#region 🧪 Caso de unknown:
expectType<never>(T as Difference<string | number, unknown>)
expectType<never>(T as Difference<any, unknown>)
expectType<never>(T as Difference<unknown, unknown>)
expectType<unknown>(T as Difference<never, unknown>)