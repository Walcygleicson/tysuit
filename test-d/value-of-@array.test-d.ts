// ℹ️ Bateria de testes dedicado para o caso de 'array'.

import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { ValueOf } from '../index'

// #region 🧪 Padrão:

// #region 🧪 Tupla fixa:
expectType<0 | 1 | 2>(T as ValueOf<[0, 1, 2]>)
expectType<string | number>(T as ValueOf<[string, number]>)
expectType<0 | string>(T as ValueOf<[0, string]>)
expectType<number>(T as ValueOf<[0, 1, number]>)

// #region 🧪 Array genérico:
expectType<number>(T as ValueOf<number[]>)
expectType<string | number>(T as ValueOf<(string | number)[]>)

// #region 🧪 Array vazio:
expectType<never>(T as ValueOf<[]>)

// #region 🧪 Um único elemento:
expectType<0>(T as ValueOf<[0]>)

// #region 🧪 Readonly array:
expectType<0 | 1>(T as ValueOf<readonly [0, 1]>)
expectType<number | readonly[]>(T as ValueOf<[number, readonly[]]>)

// #region 🧪 Elemento opcional:
expectType<undefined | 0 | 1>(T as ValueOf<[0, 1?]>)

// #region 🧪 Elemento rest à direita:
expectType<number | string>(T as ValueOf<[number, ...string[]]>)

// #region 🧪 Elemento rest à esquerda:
expectType<number | string>(T as ValueOf<[...string[], number]>)

// #region 🧪 União de tipo de elemento:
expectType<"a" | "b" | 0 | 1>(T as ValueOf<["a" | "b", 0 | 1]>)

// #region 🧪 União de array:
expectType<"a" | "b" | 0 | 1 | undefined>(T as ValueOf<["a", "b"] | [0, 1?]>)

// #region 🧪 Caso de 'any':
expectType<any>(T as ValueOf<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as ValueOf<never>)
