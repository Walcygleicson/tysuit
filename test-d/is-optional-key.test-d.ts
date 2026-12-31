import { expectType } from 'tsd'
import { SYM, T } from './test-helpers'
import type { IsOptionalKey } from '../index'

type O = {
    req_1: string,
    req_2: any
    opt_1?: number,
    opt_2?: any
    undef: undefined | number,
    readonly read_req: string
    readonly read_opt?: number,
}

// #region 🧪 Padrão:
expectType<true>(T as IsOptionalKey<O, "opt_1">)
expectType<false>(T as IsOptionalKey<O, "req_1">)

// #region 🧪 Propriedade readonly:
expectType<true>(T as IsOptionalKey<O, "read_opt">)
expectType<false>(T as IsOptionalKey<O, "read_req">)

// #region 🧪 Chave simbólica:
expectType<true>(T as IsOptionalKey<{ [SYM]?: any }, typeof SYM>)
expectType<false>(T as IsOptionalKey<{[SYM]: any}, typeof SYM>)

// #region 🧪 Chave numérica:
expectType<true>(T as IsOptionalKey<{ 0?: number }, 0>)
expectType<false>(T as IsOptionalKey<{0: number}, 0>)

// #region 🧪 Objeto vazio:
expectType<never>(T as IsOptionalKey<{}, never>) // Sem chaves

// #region 🧪 União de objetos:
expectType<true>(T as IsOptionalKey<{ a?: 1 } | { a?: 2 }, "a">)
expectType<boolean>(T as IsOptionalKey<{ a?: 1 } | { a: 2 }, "a">)
expectType<false>(T as IsOptionalKey<{ a: 1 } | { a: 2 }, "a">)

//#region 🧪 União de chaves:
expectType<true>(T as IsOptionalKey<O, "opt_1" | "opt_2">)
expectType<false>(T as IsOptionalKey<O, "req_1" | "req_2">)
expectType<boolean>(T as IsOptionalKey<O, "opt_1" | "req_1">)

//#region 🧪 União de chave e objetos:
expectType<true>(T as IsOptionalKey<{ a?: any } | { b?: any }, "a" | "b">)
expectType<false>(T as IsOptionalKey<{ a: any } | { b: any }, "a" | "b">)
expectType<boolean>(T as IsOptionalKey<{a?: any} | {b: any}, "a" | "b">)

// #region 🧪 Caso de array:
expectType<true>(T as IsOptionalKey<[0, 1?], "1">)
expectType<false>(T as IsOptionalKey<[0, 1?], "0">)
expectType<false>(T as IsOptionalKey<[0, 1?], "concat">)

// #region 🧪 Caso de função:
expectType<never>(T as IsOptionalKey<()=>void, never>) // Assinatura de função n]ao tem propriedades

// #region 🧪 Caso de Set<> e ReadonlySet<>:
expectType<false>(T as IsOptionalKey<Set<unknown>, "keys">)

// #region 🧪 Index signature Record<>:
expectType<false>(T as IsOptionalKey<Record<string, any>, string>)

// #region 🧪 Index signature explícita {[x]: any}:
expectType<false>(T as IsOptionalKey<{[x: number]: any}, number>)

// #region 🧪 Híbrido (propriedade nomeada + index signature):
expectType<false>(T as IsOptionalKey<{[x: number]: any, a: any}, "a" | number>)

// #region 🧪 Genérico <object>:
expectType<never>(T as IsOptionalKey<object, never>)

// #region 🧪 Caso de 'any':
expectType<boolean>(T as IsOptionalKey<any, any>)
expectType<boolean>(T as IsOptionalKey<any, "any-key">)
expectType<boolean>(T as IsOptionalKey<{a?: 1}, any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as IsOptionalKey<never, never>)
expectType<never>(T as IsOptionalKey<{ a?: 1 }, never>)

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = IsOptionalKey<unknown, unknown>
//@ts-expect-error
type _2 = IsOptionalKey<{a?: 1}, unknown>