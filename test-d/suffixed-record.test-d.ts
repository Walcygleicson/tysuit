import { expectType, expectAssignable, expectNotAssignable } from 'tsd'
import { any, T } from './test-helpers'
import type { SuffixedRecord } from '../index'

// #region 🧪 Padrão:
expectType<{ [k: `${string}-foo`]: any }>(T as SuffixedRecord<"-foo">)

//#region 🧪 Valor da propriedade tipada:
expectType<{ [k: `${string}_`]: number }>(T as SuffixedRecord<"_", number>)
const _1: SuffixedRecord<"_", string> = {a_: "foo"}

//#region 🧪 Tesde de atribuição:
const user: SuffixedRecord<"-user", number> = {}
expectType<number>(user["age-user"])
expectType<number>(user["anything-user"])
expectAssignable<SuffixedRecord<"_">>({ a_: 123 })
expectNotAssignable<SuffixedRecord<"_">>({a_: 123, b: 321})

// #region 🧪 Chave numérica:
const _2: SuffixedRecord<"_"> = { "0_": 123 }

//#region 🧪 Prfixo vazio:
const _3: SuffixedRecord<""> = {a: 1, b: 2} // aceita qualquer chave

// #region 🧪 Objeto vazio:
const _4: SuffixedRecord<"_"> = {}

//#region 🧪 União de prefixo:
expectAssignable<SuffixedRecord<"_" | "$", number>>({ a$: 123 })
expectAssignable<SuffixedRecord<'_' | '$', number>>({ a_: 123 })
expectAssignable<SuffixedRecord<"_" | "$", number>>({ a_: 123, b$: 321 })

//#region 🧪 Prefixo template literal:
const _4a: SuffixedRecord<`_${number}`> = {a_1: 1} 

//#region 🧪 Prefixo genérico 'string':
const _4b: SuffixedRecord<string> = { abc: 1 } // Sufixo genérico aceita qualquer chave sem restrções
const _4bb: SuffixedRecord<string> = {"": 1}

//#region 🧪 Prefixo genérico 'number':
const _4c: SuffixedRecord<number> = {a1: 1} // A chave deve terminar com um número

//#region 🧪 Prefixo 'any':
const _4d: SuffixedRecord<any> = { abc: 1 }
const _4e: SuffixedRecord<any> = {"": 1}

//#region 🧪 Prefixo 'never':
expectType<{}>(T as SuffixedRecord<never>)
const _5: SuffixedRecord<never> = { a: 1 } // Mesmo resultado quando o sufixo é "", sem sufixo designado aqui. Aceita qualquer chave
const _5a: SuffixedRecord<never> = {"": 1}

//#region 🧪 Caso de 'any':
const _6: SuffixedRecord<"_", number> = any

//#region 🧪 Propriedade simbólica:
const _7: SuffixedRecord<"_", number> = { [Symbol()]: 1 }
const _7a: SuffixedRecord<"_", number> = {[Symbol()]: 1, abc_: 2}

// #region 🧪 Espera erro:
//@ts-expect-error 
const a: SuffixedRecord<"_"> = { a: 1, b: 2 }
//@ts-expect-error
const b: SuffixedRecord<"_", number> = { a_: "foo" }
//@ts-expect-error
const c: SuffixedRecord<"_" | "$", number> = { a: 1 }
//@ts-expect-error
const d: SuffixedRecord<`_${number}`> = { a_: 123 } // A chave deve conter o sufixo "_" seguido de qualquer número.
//@ts-expect-error
const e: SuffixedRecord<number> = { abc: 1 } // A chave deve começar com um número.
//@ts-expect-error
const f: SuffixedRecord<"_", number> = { [Symbol()]: 1, a: 2 }
//@ts-expect-error
const g :SuffixedRecord<number> = {ab1: 1} // ⚠️ Limitação do TS