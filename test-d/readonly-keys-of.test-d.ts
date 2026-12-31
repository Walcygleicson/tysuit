import { expectType } from 'tsd'
import { SYM, T } from './test-helpers'
import type { ReadonlyKeysOf } from '../index'

// #region 🧪 Padrão:
expectType<"a" | "b">(T as ReadonlyKeysOf<{ readonly a: any, readonly b: any, c: any}>)

// #region 🧪 Todas as propriedades readonly:
expectType<"a" | "b">(T as ReadonlyKeysOf<{readonly a: any, readonly b: any}>)

// #region 🧪 Nenhuma propriedade readonly:
expectType<never>(T as ReadonlyKeysOf<{a: any, b: any}>)

// #region 🧪 Propriedade opcional:
expectType<"a" | "b">(T as ReadonlyKeysOf<{ readonly a?: any, readonly b?: any, c?: any}>)

// #region 🧪 Chave simbólica:
expectType<typeof SYM | "a">(T as ReadonlyKeysOf<{ readonly [SYM]: any,  readonly a: any, b: any}>)

// #region 🧪 Chave numérica:
expectType<0 | 1>(T as ReadonlyKeysOf<{ readonly 0: any, readonly 1: any, 2: any}>)

// #region 🧪 Objetos aninhados:
expectType<"a">(T as ReadonlyKeysOf<{readonly a: any, b: {readonly x: any}}>)

// #region 🧪 Objeto vazio:
expectType<never>(T as ReadonlyKeysOf<{}>)

// #region 🧪 União de objetos:
expectType<"a" | "x">(T as ReadonlyKeysOf<{readonly a: any, b: any} | {readonly x: any, y: any}>)

// #region 🧪 Caso de array:
expectType<typeof Symbol.unscopables>(T as ReadonlyKeysOf<[0, 1?]>);
expectType<number | typeof Symbol.unscopables | "length">(T as ReadonlyKeysOf<readonly string[]>)

// #region 🧪 Caso de função:
expectType<never>(T as ReadonlyKeysOf<()=>void>)

// #region 🧪 Caso de Set<> e ReadonlySet<>:
expectType<typeof Symbol.toStringTag | 'size'>(T as ReadonlyKeysOf<Set<any>>);

// #region 🧪 Index signature Record<>:
expectType<never>(T as ReadonlyKeysOf<Record<string, any>>)

// #region 🧪 Index signature explícita {[x]: any}:
expectType<number>(T as ReadonlyKeysOf<{[s: string]: any, readonly [n: number]: any}>)

// #region 🧪 Híbrido (propriedade nomeada + index signature):
expectType<number | "a">(T as ReadonlyKeysOf<{readonly [n: number]: any, readonly a: any, b: any}>)

// #region 🧪 Genérico <object>:
expectType<never>(T as ReadonlyKeysOf<never>)

// #region 🧪 Caso de 'any':
expectType<any>(T as ReadonlyKeysOf<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as ReadonlyKeysOf<never>)

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = ReadonlyKeysOf<unknown>
//@ts-expect-error
type _2 = ReadonlyKeysOf<string>