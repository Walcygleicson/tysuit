import { expectType } from 'tsd'
import { T, SYM } from './test-helpers'
import type { OptionalKeysOf } from '../index'

type ABKeys = "a" | "b"

// #region 🧪 Padrão:
expectType<ABKeys>(T as OptionalKeysOf<{ a?: any, b?: any, c: number }>)

// #region 🧪 Propriedade readonly:
expectType<ABKeys>(T as OptionalKeysOf<{ readonly a?: any, readonly b?: any, readonly c: any}>)

// #region 🧪 Todas as propriedades opcionais:
expectType<ABKeys>(T as OptionalKeysOf<{a?: any, b?: any}>)

// #region 🧪 Nenhuma propriedade opcional:
expectType<never>(T as OptionalKeysOf<{a: any, b: any}>)

// #region 🧪 Chave simbólica:
expectType<typeof SYM | "a">(T as OptionalKeysOf<{ [SYM]?: any, a?: any, b: any }>)
expectType<"a">(T as OptionalKeysOf<{[SYM]: any, a?: any}>)

// #region 🧪 Chave numérica:
expectType<0 | 1>(T as OptionalKeysOf<{0?: any, 1?: any, 2: any}>)

// #region 🧪 Objetos aninhados:
expectType<"a">(T as OptionalKeysOf<{a?: any, b: {x?: any}}>)

// #region 🧪 Objeto vazio:
expectType<never>(T as OptionalKeysOf<{}>)

// #region 🧪 União de objetos:
expectType<"a" | "x">(T as OptionalKeysOf<{a?: any, b: any} | {x?: any, y: any}>)

// #region 🧪 Caso de array:
expectType<"1">(T as OptionalKeysOf<[0, 1?]>) // Unica propriedade opcional do objeto

// #region 🧪 Caso de função:
expectType<never>(T as OptionalKeysOf<()=>void>)

// #region 🧪 Caso de Set<> e ReadonlySet<>:
expectType<never>(T as OptionalKeysOf<Set<any>>)

// #region 🧪 Index signature Record<>:
expectType<never>(T as OptionalKeysOf<Record<string, any>>)

// #region 🧪 Index signature explícita {[x]: any}:
expectType<never>(T as OptionalKeysOf<{[x: string]: any}>)

// #region 🧪 Híbrido (propriedade nomeada + index signature):
expectType<"a">(T as OptionalKeysOf<{[x: number]: any, a?: any}>)

// #region 🧪 Genérico <object>:
expectType<never>(T as OptionalKeysOf<object>)

// #region 🧪 Caso de 'any':
expectType<any>(T as OptionalKeysOf<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as OptionalKeysOf<never>)

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = OptionalKeysOf<unknown>
//@ts-expect-error
type _2 = OptionalKeysOf<string>