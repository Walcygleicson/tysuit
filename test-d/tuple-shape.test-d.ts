import { expectType } from 'tsd'
import { T} from './test-helpers'
import type { TupleShape } from '../index'

// #region 🧪 Tupla fixa:
expectType<[unknown, unknown, unknown]>(T as TupleShape<[0, 1, 2]>)
expectType<[any, any, any]>(T as TupleShape<[0, 1, 2], any>)

// #region 🧪 Array genérico:
expectType<unknown[]>(T as TupleShape<string[]>)
expectType<any[]>(T as TupleShape<string[], any>)
expectType<unknown[]>(T as TupleShape<(string | number)[]>)

// #region 🧪 Array vazio:
expectType<[]>(T as TupleShape<[]>)

// #region 🧪 Um único elemento:
expectType<[unknown]>(T as TupleShape<[1]>)

// #region 🧪 Readonly array:
expectType< readonly [unknown, unknown]>(T as TupleShape<readonly [string, number]>)

// #region 🧪 Elemento opcional:
expectType<readonly [unknown, unknown?]>(T as TupleShape<readonly [string, number?]>)

// #region 🧪 Elemento rest à direita:
expectType<[unknown, ...unknown[]]>(T as TupleShape<[string, ...number[]]>)

// #region 🧪 Elemento rest à esquerda:
expectType<[...unknown[], unknown]>(T as TupleShape<[...number[], string]>)

// #region 🧪 União de tipo de elemento:
expectType<[unknown]>(T as TupleShape<[0 | 1]>)

// #region 🧪 União de array:
expectType<[unknown] | [unknown?]>(T as TupleShape<[string] | [string?]>)

// #region 🧪 Caso de 'any':
expectType<unknown[]>(T as TupleShape<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as TupleShape<never>)

// #region 🧪 Caso de 'void':

// #region 🧪 Espera erro: