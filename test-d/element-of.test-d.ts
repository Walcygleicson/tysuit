import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { ElementOf } from '../index'

// #region 🧪 Padrão:

// #region 🧪 Tupla fixa:
expectType<0 | 1 | 2>(T as ElementOf<[0, 1, 2]>)
expectType<string | number>(T as ElementOf<[string, number]>)
expectType<0 | string>(T as ElementOf<[0, string]>)
expectType<number>(T as ElementOf<[0, 1, number]>)

// #region 🧪 Array genérico:
expectType<number>(T as ElementOf<number[]>)
expectType<string | number>(T as ElementOf<(string | number)[]>)

// #region 🧪 Array vazio:
expectType<never>(T as ElementOf<[]>)

// #region 🧪 Um único elemento:
expectType<0>(T as ElementOf<[0]>)

// #region 🧪 Readonly array:
expectType<0 | 1>(T as ElementOf<readonly [0, 1]>)
expectType<number | readonly[]>(T as ElementOf<[number, readonly[]]>)

// #region 🧪 Elemento opcional:
expectType<undefined | 0 | 1>(T as ElementOf<[0, 1?]>)

// #region 🧪 Elemento rest à direita:
expectType<number | string>(T as ElementOf<[number, ...string[]]>)

// #region 🧪 Elemento rest à esquerda:
expectType<number | string>(T as ElementOf<[...string[], number]>)

// #region 🧪 União de tipo de elemento:
expectType<"a" | "b" | 0 | 1>(T as ElementOf<["a" | "b", 0 | 1]>)

// #region 🧪 União de array:
expectType<"a" | "b" | 0 | 1 | undefined>(T as ElementOf<["a", "b"] | [0, 1?]>)

// #region 🧪 Caso de 'any':
expectType<any>(T as ElementOf<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as ElementOf<never>)

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = ElementOf<unknown>
//@ts-expect-error
type _2 = ElementOf<void>
//@ts-expect-error
type _3 = ElementOf<null>
//@ts-expect-error
type _4 = ElementOf<{[x: number]: any, length: number}>
