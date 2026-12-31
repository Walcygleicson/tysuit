import { expectType } from 'tsd'
import { SYM, T } from './test-helpers'
import type { RequiredKeysOf } from '../index'

// #region 🧪 Padrão:
expectType<"a" | "b">(T as RequiredKeysOf<{a: any, b: any, c?: any}>)

// #region 🧪 Propriedade readonly:
expectType<"a" | "b">(T as RequiredKeysOf<{readonly a: 0, readonly b: 1, readonly c?: 2}>)

// #region 🧪 Todas as propriedades opcionais:
expectType<never>(T as RequiredKeysOf<{a?: any, b?: any}>)

// #region 🧪 Nenhuma propriedade opcional:
expectType<"a" | "b">(T as RequiredKeysOf<{a: any, b: any}>)

// #region 🧪 Chave simbólica:
expectType<typeof SYM | "a">(T as RequiredKeysOf<{ [SYM]: any, a: any, b?: any }>)
expectType<"a">(T as RequiredKeysOf<{[SYM]?: any, a: any}>)

// #region 🧪 Chave numérica:
expectType<0 | 1>(T as RequiredKeysOf<{0: any, 1: any, 2?: any}>)

// #region 🧪 Objetos aninhados:
expectType<"a">(T as RequiredKeysOf<{a: {x: 1}, b?: {y: 2}}>)

// #region 🧪 Objeto vazio:
expectType<never>(T as RequiredKeysOf<{}>)

// #region 🧪 União de objetos:
expectType<"a" | "y">(T as RequiredKeysOf<{a: any, b?: any} | {x?: any, y: any}>)

// #region 🧪 Caso de array:
expectType<
  | number
  | typeof Symbol.iterator
  | typeof Symbol.unscopables
  | '0'
  | 'length'
  | 'toString'
  | 'toLocaleString'
  | 'pop'
  | 'push'
  | 'concat'
  | 'join'
  | 'reverse'
  | 'shift'
  | 'slice'
  | 'sort'
  | 'splice'
  | 'unshift'
  | 'indexOf'
  | 'lastIndexOf'
  | 'every'
  | 'some'
  | 'forEach'
  | 'map'
  | 'filter'
  | 'reduce'
  | 'reduceRight'
  | 'find'
  | 'findIndex'
  | 'fill'
  | 'copyWithin'
  | 'entries'
  | 'keys'
  | 'values'
  | 'includes'
  | 'flatMap'
  | 'flat'
  | 'at'
  | 'findLast'
  | 'findLastIndex'
  | 'toReversed'
  | 'toSorted'
  | 'toSpliced'
  | 'with'
>(T as RequiredKeysOf<[0, 1?]>);

// #region 🧪 Caso de função:
expectType<never>(T as RequiredKeysOf<()=>void>)

// #region 🧪 Caso de Set<> e ReadonlySet<>:
expectType<
  | typeof Symbol.iterator
  | typeof Symbol.toStringTag
  | 'add'
  | 'clear'
  | 'delete'
  | 'forEach'
  | 'has'
  | 'size'
  | 'entries'
  | 'keys'
  | 'values'
  | 'union'
  | 'intersection'
  | 'difference'
  | 'symmetricDifference'
  | 'isSubsetOf'
  | 'isSupersetOf'
  | 'isDisjointFrom'
>(T as RequiredKeysOf<Set<number>>);

// #region 🧪 Index signature Record<>:
expectType<string>(T as RequiredKeysOf<Record<string, any>>)

// #region 🧪 Index signature explícita {[x]: any}:
expectType<string | number>(T as RequiredKeysOf<{[x: string]: any, [x: number]: any}>)

// #region 🧪 Híbrido (propriedade nomeada + index signature):
expectType<number | "a">(T as RequiredKeysOf<{[x: number]: any, a: any, b?: any}>)

// #region 🧪 Genérico <object>:
expectType<never>(T as RequiredKeysOf<object>)

// #region 🧪 Caso de 'any':
expectType<any>(T as RequiredKeysOf<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as RequiredKeysOf<never>)

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = RequiredKeysOf<unknown>
//@ts-expect-error
type _2 = RequiredKeysOf<number>