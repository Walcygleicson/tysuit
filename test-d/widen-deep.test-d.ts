import { expectType } from 'tsd'
import { symbol, T } from './test-helpers'
import type { WidenDeep } from '../index'

// #region 🧪 Padrão:

// #region 🧪 Objeto literal:
expectType<{a: number, b: {x: string, y: [number]}}>(T as WidenDeep<{a: 1, b: {x: "foo", y: [1]}}>)

// #region 🧪 Propriedade readonly:
expectType<{ readonly a: {readonly x: number, readonly y: readonly [number]}}>(T as WidenDeep<{readonly a: { readonly x: 1, readonly y: readonly [1]}}>)

// #region 🧪 Propriedade opcional:
expectType<{a?: { readonly x?: number}}>(T as WidenDeep<{a?: { readonly x?: 123}}>)

// #region 🧪 Chave simbólica:
expectType<{a: {[symbol]: number}}>(T as WidenDeep<{a: {[symbol]: 123}}>)

// #region 🧪 Chave numérica:
expectType<{0: {1: number}}>(T as WidenDeep<{0: {1: 123}}>)

// #region 🧪 Objeto vazio:
expectType<{}>(T as WidenDeep<{}>)

// #region 🧪 União de objetos:
expectType<{a: {x: number}} | {b: {y: string}}>(T as WidenDeep<{a: {x: 123}} | {b: {y: "foo"}}>)

// #region 🧪 Interseção de objetos:
expectType<{a: number, b: {x: string}}>(T as WidenDeep<{a: 123} & {b: {x: "foo"}}>)

// #region 🧪 Caso de array:
expectType<readonly [number, [string, {a: boolean}]]>(T as WidenDeep<readonly [123, ["foo", {a: true}]]>)

// #region 🧪 Caso de função:
expectType<() => void>(T as WidenDeep<() => void>)
expectType<{a: ()=> "foo"}>(T as WidenDeep<{a: ()=> "foo"}>)

// #region 🧪 Caso de Set<>:
expectType<Set<[number, number, number]>>(T as WidenDeep<Set<[1, 2, 3]>>)
expectType<{ a: { x: Set<number> } }>(T as WidenDeep<{ a: { x: Set<1> } }>)

//#region 🧪 Caso de Map<>:
expectType<Map<[number], { a: string }>>(T as WidenDeep<Map<[1], { a: "foo" }>>)

//#region 🧪 Caso de Promise<> e PromiseLike:
expectType<Promise<{ a: string }>>(T as WidenDeep<Promise<{ a: "foo" }>>)
expectType<{ a: Promise<[number]> }>(T as WidenDeep<{ a: Promise<[1]> }>)
expectType<PromiseLike<string>>(T as WidenDeep<PromiseLike<"foo">>)

// #region 🧪 Index signature Record<>:
expectType<Record<string, number>>(T as WidenDeep<Record<string, 123>>)

// #region 🧪 Index signature explícita {[x]: any}:
expectType<{[x: string]: number}>(T as WidenDeep<{[x: string]: 123}>)

// #region 🧪 Híbrido (propriedade nomeada + index signature):
expectType<{a: {[x: string]: number}}>(T as WidenDeep<{a: {[x: string]: 123}}>)

// #region 🧪 Genérico <object>:
expectType<object>(T as WidenDeep<object>)

// #region 🧪 Caso de 'any':
expectType<any>(T as WidenDeep<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as WidenDeep<never>)

// #region 🧪 Caso de 'unknown':
expectType<unknown>(T as WidenDeep<unknown>)

// #region 🧪 Caso de 'void':
expectType<void>(T as WidenDeep<void>)

//#region 🧪 Caso de 'null' e 'undefined':
expectType<null>(T as WidenDeep<null>)
expectType<undefined>(T as WidenDeep<undefined>)