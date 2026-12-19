import { expectType } from 'tsd'
import { SYM, T } from './test-helpers'
import type { OmitOptional } from '../index'

// #region 🧪 Padrão:
expectType<{b: number}>(T as OmitOptional<{a?: string, b: number}>)

// #region 🧪 Propriedade readonly:
expectType<{readonly b: number}>(T as OmitOptional<{ readonly a?: string, readonly b: number}>)

// #region 🧪 Todas as propriedades opcionais:
expectType<{}>(T as OmitOptional<{a?: number, b?: string}>)

// #region 🧪 Nenhuma propriedade opcional:
expectType<{a: number, b: string}>(T as OmitOptional<{a: number, b: string}>)

// #region 🧪 Chave simbólica:
expectType<{ b: number }>(T as OmitOptional<{ [SYM]?: any, b: number }>)
expectType<{ [SYM]: any }>(T as OmitOptional<{ [SYM]: any, b?: number}>)

// #region 🧪 Chave numérica:
expectType<{1: number}>(T as OmitOptional<{0?: number, 1: number}>)

// #region 🧪 Objetos aninhados:
expectType<{a: {x?: number}}>(T as OmitOptional<{a: {x?: number}, b?: string}>)

// #region 🧪 Objeto vazio:
expectType<{}>(T as OmitOptional<{}>)

// #region 🧪 União de objetos:
expectType<{a: number} | {x: string}>(T as OmitOptional<{a: number, b?: any} | {x: string, y?: any}>)

// #region 🧪 Interseção de objetos:
expectType<{a: number, y: string}>(T as OmitOptional<{a: number, b?: any} & {x?: any, y: string}>)

// #region 🧪 Caso de array:
expectType<[0, 1?]>(T as OmitOptional<[0, 1?]>) // Array é inalterado. Incluir lógica para para tratar este caso sairia muito caro (Implementar tipo dedicado para array)

// #region 🧪 Caso de Não-Recursivos:
expectType<Date>(T as OmitOptional<Date>)
expectType<Function>(T as OmitOptional<Function>)

// #region 🧪 Caso de função:
expectType<()=> void>(T as OmitOptional<()=> void>)

// #region 🧪 Caso de Set<> e ReadonlySet<>:
expectType<Set<number>>(T as OmitOptional<Set<number>>)
expectType<ReadonlySet<number>>(T as OmitOptional<ReadonlySet<number>>)

// #region 🧪 Caso de Map<> e ReadonlyMap<>:
expectType<Map<unknown, unknown>>(T as OmitOptional<Map<unknown, unknown>>)

// #region 🧪 Index signature Record<>:
expectType<Record<string, any>>(T as OmitOptional<Record<string, any>>)

// #region 🧪 Index signature explícita {[x]: any}:
expectType<{[x: string]: any}>(T as OmitOptional<{[x: string]: any}>)

// #region 🧪 Híbrido (propriedade nomeada + index signature):
expectType<{[x: string]: any, b: number}>(T as OmitOptional<{[x: string]: any, a?: string, b: number}>)

// #region 🧪 Genérico <object>:
expectType<object>(T as OmitOptional<object>)

// #region 🧪 Caso de 'any':
expectType<any>(T as OmitOptional<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as OmitOptional<never>)