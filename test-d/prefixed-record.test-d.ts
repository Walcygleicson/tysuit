import { expectType, expectAssignable, expectNotAssignable } from 'tsd'
import { any, T } from './test-helpers'
import type { PrefixedRecord } from '../index'

// #region 🧪 Padrão:
expectType<{ [k: `foo-${string}`]: any }>(T as PrefixedRecord<"foo-">)

//#region 🧪 Valor da propriedade tipada:
expectType<{ [k: `_${string}`]: number }>(T as PrefixedRecord<"_", number>)
const _1: PrefixedRecord<"_", string> = {_a: "foo"}

//#region 🧪 Tesde de atribuição:
const user: PrefixedRecord<"user-", number> = {}
expectType<number>(user["user-age"])
expectType<number>(user["user-anything"])
expectAssignable<PrefixedRecord<"_">>({ _a: 123 })
expectNotAssignable<PrefixedRecord<"_">>({_a: 123, b: 321})

// #region 🧪 Chave numérica:
const _2: PrefixedRecord<"_"> = { _0: 123 }

//#region 🧪 Prfixo vazio:
const _3: PrefixedRecord<""> = {a: 1, b: 2} // aceita qualquer chave

// #region 🧪 Objeto vazio:
const _4: PrefixedRecord<"_"> = {}

//#region 🧪 União de prefixo:
expectAssignable<PrefixedRecord<"_" | "$", number>>({ $a: 123 })
expectAssignable<PrefixedRecord<'_' | '$', number>>({ _a: 123 })
expectAssignable<PrefixedRecord<"_" | "$", number>>({ _a: 123, $b: 321 })

//#region 🧪 Prefixo template literal:
const _4a: PrefixedRecord<`_${number}`> = {_1a: 1} 

//#region 🧪 Prefixo genérico 'string':
const _4b: PrefixedRecord<string> = { abc: 1 } // Prefixo genérico aceita qualquer chave sem restrções
const _4bb: PrefixedRecord<string> = {"": 1}

//#region 🧪 Prefixo genérico 'number':
const _4c: PrefixedRecord<number> = {"0abc": 1} // A chave deve começar com um número

//#region 🧪 Prefixo 'any':
const _4d: PrefixedRecord<any> = { abc: 1 }
const _4e: PrefixedRecord<any> = {"": 1}

//#region 🧪 Prefixo 'never':
expectType<{}>(T as PrefixedRecord<never>)
const _5: PrefixedRecord<never> = { a: 1 } // Mesmo resultado quando o prefixo é "", sem prefixo designado aqui. Aceita qualquer chave
const _5a: PrefixedRecord<never> = {"": 1}

//#region 🧪 Caso de 'any':
const _6: PrefixedRecord<"_", number> = any

//#region 🧪 Propriedade simbólica:
const _7: PrefixedRecord<"_", number> = { [Symbol()]: 1 }
const _7a: PrefixedRecord<"_", number> = {[Symbol()]: 1, _a: 2}

// #region 🧪 Espera erro:
//@ts-expect-error 
const a: PrefixedRecord<"_"> = { a: 1, _b: 2 }
//@ts-expect-error
const b: PrefixedRecord<"_", number> = { _a: "foo" }
//@ts-expect-error
const c: PrefixedRecord<"_" | "$", number> = { a: 1 }
//@ts-expect-error
const d: PrefixedRecord<`_${number}`> = { _a: 123 } // A chave deve conter o prefixo "_" seguido de qualquer número.
//@ts-expect-error
const e: PrefixedRecord<number> = { abc: 1 } // A chave deve começar com um número.
//@ts-expect-error
const f: PrefixedRecord<"_", number> = { [Symbol()]: 1, a: 2 }