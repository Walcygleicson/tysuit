import { expectType } from 'tsd'
import { SYM, T } from './test-helpers'
import type { KeyOfUnion } from '../index'

type U = { a?: number, x: any } | { readonly b: string, x: any } | { c: boolean, x: any };

// #region 🧪 Comparação - Padrão:
expectType<"a" | "b" | "c" | "x">(T as KeyOfUnion<U>)
expectType<"x">(T as keyof U)

//#region 🧪 Comparação - Sem propriedade comuns na união:
expectType<"a" | "b">(T as KeyOfUnion<{ a: any } | { b: any }>)
expectType<never>(T as keyof ({a: any} | {b: any}))

// #region 🧪 Chave simbólica:
expectType<typeof SYM | "a">(T as KeyOfUnion<{[SYM]: any} | {a: any}>)

// #region 🧪 Objeto vazio:
expectType<never>(T as KeyOfUnion<{}>)

// #region 🧪 Interseção de objetos:
expectType<"a" | "b">(T as KeyOfUnion<{a: any} & {b: any}>)

// #region 🧪 Caso de array:
expectType<keyof [0, 1]>(T as KeyOfUnion<[0, 1] | ["a"]>) //⚠️

// #region 🧪 Caso de Não-Recursivos:
expectType<keyof Set<unknown>>(T as KeyOfUnion<Set<unknown>>)

// #region 🧪 Caso de função:
expectType<never>(T as KeyOfUnion<()=>void>)

// #region 🧪 Index signature Record<>:
expectType<string | number>(T as KeyOfUnion<Record<string, any> | Record<number, any>>)

// #region 🧪 Genérico <object>:
expectType<never>(T as KeyOfUnion<object>)

// #region 🧪 Caso de 'any':
expectType<string | number | symbol>(T as KeyOfUnion<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as KeyOfUnion<never>)