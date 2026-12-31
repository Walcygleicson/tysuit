import { expectType } from 'tsd'
import { SYM, T } from './test-helpers'
import type { IsRequiredKey } from '../index'


// #region 🧪 Padrão:
expectType<true>(T as IsRequiredKey<{ a: any, b?: any }, "a">)
expectType<true>(T as IsRequiredKey<{a: undefined | string}, "a">)
expectType<false>(T as IsRequiredKey<{ a: any, b?: any }, "b">)

// #region 🧪 Propriedade readonly:
expectType<true>(T as IsRequiredKey<{ readonly a: any }, "a">)
expectType<false>(T as IsRequiredKey<{ readonly a?: any}, "a">)

// #region 🧪 Chave simbólica:
expectType<true>(T as IsRequiredKey<{ [SYM]: any }, typeof SYM>)
expectType<false>(T as IsRequiredKey<{[SYM]?: any}, typeof SYM>)

// #region 🧪 Chave numérica:
expectType<true>(T as IsRequiredKey<{ 0: number }, 0>)
expectType<false>(T as IsRequiredKey<{0?: number}, 0>)

// #region 🧪 Objeto vazio:
expectType<never>(T as IsRequiredKey<{}, never>)

// #region 🧪 União de objetos:
expectType<true>(T as IsRequiredKey<{ a: 1 } | { a: 2 }, "a">)
expectType<false>(T as IsRequiredKey<{ a?: 1 } | { a?: 2 }, "a">)
expectType<boolean>(T as IsRequiredKey<{a?: 1} | {a: 2}, "a">)

// #region 🧪 Caso de array:
expectType<true>(T as IsRequiredKey<[0, 1?], "0">)
expectType<true>(T as IsRequiredKey<[0, 1?], "concat">)
expectType<false>(T as IsRequiredKey<[0, 1?], "1">)

// #region 🧪 Caso de função:
expectType<never>(T as IsRequiredKey<()=>void, never>)

// #region 🧪 Caso de Set<> e ReadonlySet<>:
expectType<true>(T as IsRequiredKey<Set<any>, "add">)

// #region 🧪 Index signature Record<>:
expectType<true>(T as IsRequiredKey<Record<string, any>, string>)

// #region 🧪 Index signature explícita {[x]: any}:
expectType<true>(T as IsRequiredKey<{[x: number]: any}, number>)

// #region 🧪 Genérico <object>:
expectType<never>(T as IsRequiredKey<object, never>)

// #region 🧪 Caso de 'any':
expectType<boolean>(T as IsRequiredKey<any, any>)
expectType<boolean>(T as IsRequiredKey<any, "any-key">)
expectType<boolean>(T as IsRequiredKey<{a?:1}, any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as IsRequiredKey<never, never>)
expectType<never>(T as IsRequiredKey<any, never>)
expectType<never>(T as IsRequiredKey<{a: 1}, never>)

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = IsRequiredKey<unknown, unknown>
//@ts-expect-error
type _2 = IsRequiredKey<{a: any}, unknown>