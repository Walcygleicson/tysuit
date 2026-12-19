import { expectType } from 'tsd'
import { SYM, T } from './test-helpers'
import type { Mutable } from '../index'

//#region 🧪 Primitivos:
expectType<string>(T as Mutable<string>)
expectType<null>(T as Mutable<null>)

//#region 🧪 Branded type:
expectType<string & { readonly _brand: symbol}>(T as Mutable<string & { readonly _brand: symbol}>) // São inalteráveis

// #region 🧪 Padrão:
expectType<{ a: 1, b: 2 }>(T as Mutable<{ readonly a: 1, readonly b: 2 }>)
expectType<{ a: number, b: string }>(T as Mutable<{ readonly a: number, readonly b: string }>)
expectType<{a: number, b: string}>(T as Mutable<{a: number, readonly b: string}>)

// #region 🧪 Nenhuma propriedade readonly:
expectType<{a: number, b: string}>(T as Mutable<{a: number, b: string}>)

// #region 🧪 Propriedade opcional:
expectType<{a?: number, b: string}>(T as Mutable<{ readonly a?: number,  readonly b: string}>)

// #region 🧪 Chave simbólica:
expectType<{[SYM]: any}>(T as Mutable<{ readonly [SYM]: any}>)

// #region 🧪 Chave numérica:
expectType<{0: any, 1: any}>(T as Mutable<{ readonly 0: any, readonly 1: any}>)

// #region 🧪 Objetos aninhados:
expectType<{a: { readonly x: number}, b: string}>(T as Mutable<{ readonly a: { readonly x: number},  readonly b: string}>)

// #region 🧪 Objeto vazio:
expectType<{}>(T as Mutable<{}>)

// #region 🧪 União de objetos:
expectType<{a: number} | {b: string}>(T as Mutable<{ readonly a: number} | { readonly b: string}>)

// #region 🧪 Interseção de objetos:
expectType<{a: number, b: string}>(T as Mutable<{readonly a: number} & { readonly b: string}>)

// #region 🧪 Caso de array:
expectType<[0, 1, 2]>(T as Mutable<readonly [0, 1, 2]>)
expectType<[any, true]>(T as Mutable<readonly [any, true]>)

//#region 🧪 Caso de Não-Recursivos:
expectType<Date>(T as Mutable<Date>)
expectType<RegExp>(T as Mutable<RegExp>)

// #region 🧪 Caso de função:
expectType<()=>void>(T as Mutable<() => void>) // Retorna inalterado

// #region 🧪 Caso de Set<> e ReadonlySet<>:
expectType<Set<number>>(T as Mutable<ReadonlySet<number>>) // Altera para a versão mutáel
expectType<Set<number>>(T as Mutable<Set<number>>) // Inalterável

// #region 🧪 Index signature Record<>:
expectType<Record<string, any>>(T as Mutable<Record<string, any>>)

// #region 🧪 Index signature explícita {[x]: any}:
expectType<{[x: string]: any}>(T as Mutable<{readonly [x: string]: any}>)

// #region 🧪 Híbrido (propriedade nomeada + index signature):
expectType<{a: number, [x: string]: any}>(T as Mutable<{ readonly a: number, readonly [x: string]: any}>)

// #region 🧪 Genérico <object>:
expectType<object>(T as Mutable<object>)

// #region 🧪 Caso de 'any':
expectType<any>(T as Mutable<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as Mutable<never>)

// #region 🧪 Caso de 'unknown':
expectType<unknown>(T as Mutable<unknown>)

// #region 🧪 Caso de 'void':
expectType<void>(T as Mutable<void>)

// #region 🧪 Espera erro:
