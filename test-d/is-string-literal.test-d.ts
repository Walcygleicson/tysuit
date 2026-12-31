import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { IsStringLiteral } from '../index'

// #region 🧪 Padrão:
expectType<true>(T as IsStringLiteral<"oi">)
expectType<true>(T as IsStringLiteral<"123">)

// #region 🧪 Espaço em branco:
expectType<true>(T as IsStringLiteral<" ">)

// #region 🧪 String vazia:
expectType<true>(T as IsStringLiteral<"">)

// #region 🧪 Interpolação:
expectType<false>(T as IsStringLiteral<`a${string}`>)
expectType<false>(T as IsStringLiteral<`a${number}`>)
expectType<true>(T as IsStringLiteral<`a-${undefined}`>) // "a-undefined"

// #region 🧪 Interpolação com 'any' e 'never':
expectType<false>(T as IsStringLiteral<`a${any}`>)
expectType<never>(T as IsStringLiteral<`a${never}`>) // Colapsa para never

// #region 🧪 Interpolação com união de tipos:
expectType<boolean>(T as IsStringLiteral<`a${number | "bu"}`>) // Produz "abuu" | `a${number}`

// #region 🧪 União de strings:
expectType<true>(T as IsStringLiteral<"a" | "b">)
expectType<false>(T as IsStringLiteral<string | `a${string}`>)
expectType<boolean>(T as IsStringLiteral<"a" | `a${number}`>)

// #region 🧪 Genérico 'string':
expectType<false>(T as IsStringLiteral<string>)

// #region 🧪 Caso de 'any':
expectType<false>(T as IsStringLiteral<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as IsStringLiteral<never>)

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = IsStringLiteral<unknown>