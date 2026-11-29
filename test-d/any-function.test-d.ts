import { expectType, expectAssignable } from 'tsd'
import { T } from './test-helpers'
import type { AnyFunction } from '../index'

//#region 🧪 Sem tipagem de retorno e parâmetro:
expectType<(...args: any[]) => any>(T as AnyFunction)
expectAssignable<() => any>(T as AnyFunction)
expectAssignable<() => void>(T as AnyFunction)
expectAssignable<(a: string, b: number) => unknown>(T as AnyFunction)
expectAssignable<(a?: string, ...b: number[]) => void>(T as AnyFunction)

//#region 🧪 Retorno tipado:
expectType<(...args: any[]) => string>(T as AnyFunction<string>)
expectType<(...args: any[]) => void>(T as AnyFunction<void>)
expectAssignable<() => string>(T as AnyFunction<string>)
expectAssignable<(a: string) => string>(T as AnyFunction<"a" | "b">)
expectAssignable<() => 1 | 2 | 3>(T as AnyFunction<1>)

//#region 🧪 Parâmetros tipados:
expectType<(...args: string[]) => any>(T as AnyFunction<any, string[]>)
expectAssignable<(a: string, b: number, c: boolean) => void>(T as AnyFunction<void, [string, number, boolean]>)
expectAssignable<() => any>(T as AnyFunction<any, never[]>)