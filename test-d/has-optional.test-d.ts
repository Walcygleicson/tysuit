import { expectType} from 'tsd'
import type { HasOptional } from "../index"

const boolean = true as boolean,
    unique_symbol = Symbol()

// #region 🧪 Objeto literal:
expectType<HasOptional<{ a?: number, b: string }>>(true)
expectType<HasOptional<{a: number, b: string}>>(false)
expectType<HasOptional<{ a?: number, b?: number }>>(true)
expectType<HasOptional<{a: number | undefined}>>(false)

// #region 🧪 Propriedade readonly:
expectType<HasOptional<{ readonly a?: number }>>(true)
expectType<HasOptional<{ readonly a: number }>>(false)

// #region 🧪 Chave simbólica:
expectType<HasOptional<{ [unique_symbol]?: any }>>(true)
expectType<HasOptional<{[unique_symbol]: any}>>(false)

// #region 🧪 Chave numérica:
expectType<HasOptional<{ 0?: number, 1: number }>>(true)
expectType<HasOptional<{0: number, 1: number | undefined}>>(false)

// #region 🧪 Objetos aninhados:
expectType<HasOptional<{a: {x?: number}}>>(false)

// #region 🧪 Objeto vazio:
expectType<HasOptional<{}>>(false)

// #region 🧪 União de objetos:
expectType<HasOptional<{ a?: number } | { b: number }>>(boolean)
expectType<HasOptional<{ a: number } | { b: number }>>(false)
expectType<HasOptional<{a?: number} | {b?: string}>>(true)

// #region 🧪 Interseção de objetos:
expectType<HasOptional<{ a?: number } & { b: number }>>(true)

// #region 🧪 Caso de array:
expectType<HasOptional<[1, 2]>>(false)
expectType<HasOptional<[1, 2?]>>(true)
expectType<HasOptional<[1, ...number[]]>>(false)
expectType<HasOptional<[1, ...[number?]]>>(true)

// #region 🧪 Caso de função:
expectType<HasOptional<()=>void>>(false)

// #region 🧪 Caso de Set<>:
expectType<HasOptional<Set<[1, 2?]>>>(false)

// #region 🧪 Index signature Record<>:
expectType<HasOptional<Record<string, any>>>(false)

// #region 🧪 Index signature explícita {[x]: any}:
expectType<HasOptional<{[x: string]: any}>>(false)

// #region 🧪 Híbrido (propriedade nomeada + index signature):
expectType<HasOptional<{ a: number, [x: string]: any }>>(false)
expectType<HasOptional<{a?: number, [x: string]: any}>>(true)

// #region 🧪 Genérico <object>:
expectType<HasOptional<object>>(false)

// #region 🧪 Caso de any:
expectType<HasOptional<any>>(boolean)

// #region 🧪 Caso de never:
expectType<HasOptional<never>>(false)