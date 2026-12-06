import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { IsUppercase } from '../index'

// #region 🧪 Padrão:
expectType<true>(T as IsUppercase<"AB">)
expectType<false>(T as IsUppercase<"ab">)
expectType<false>(T as IsUppercase<"Ab">)

// #region 🧪 Espaço em branco:
expectType<true>(T as IsUppercase<" AB ">)
expectType<false>(T as IsUppercase<" ab ">)
expectType<false>(T as IsUppercase<" ">)

// #region 🧪 String vazia:
expectType<false>(T as IsUppercase<"">)

// #region 🧪 Dígitos:
expectType<true>(T as IsUppercase<"AB123">)
expectType<false>(T as IsUppercase<"ab123">)
expectType<false>(T as IsUppercase<"123">)

// #region 🧪 Símbolos:
expectType<true>(T as IsUppercase<"AB?">)
expectType<false>(T as IsUppercase<"ab?">)
expectType<false>(T as IsUppercase<"Ab?">)
expectType<false>(T as IsUppercase<"?">)

// #region 🧪 Interpolação com 'string' e 'number':
expectType<true>(T as IsUppercase<`AB${Uppercase<"c">}`>)
expectType<boolean>(T as IsUppercase<`AB${Uppercase<string>}`>)
expectType<false>(T as IsUppercase<`AB${Lowercase<"C">}`>)
expectType<boolean>(T as IsUppercase<`AB${Lowercase<string>}`>)
expectType<boolean>(T as IsUppercase<`AB${string}`>)
expectType<false>(T as IsUppercase<`ab${string}`>)

// #region 🧪 Interpolação com 'boolean' e 'bigint':
expectType<false>(T as IsUppercase<`AB${true}`>) // "ABtrue"
expectType<true>(T as IsUppercase<`AB${12n}`>)
expectType<boolean>(T as IsUppercase<`AB${bigint}`>)
expectType<false>(T as IsUppercase<`AB${boolean}`>) // Produz "ABtrue" | "ABfalse"

// #region 🧪 Interpolação com 'null' e 'undefined':
expectType<false>(T as IsUppercase<`AB${null}`>)
expectType<false>(T as IsUppercase<`AB${undefined}`>)

// #region 🧪 Interpolação com 'any' e 'never':
expectType<boolean>(T as IsUppercase<`AB${any}`>)
expectType<never>(T as IsUppercase<`AB${never}`>)

// #region 🧪 Interpolação com união de tipos:
expectType<boolean>(T as IsUppercase<`AB${Uppercase<"c"> | Lowercase<"C">}`>)
expectType<boolean>(T as IsUppercase<`AB${"c" | "C"}`>)
expectType<true>(T as IsUppercase<`AB${"C" | "D"}`>)

// #region 🧪 União de strings:
expectType<true>(T as IsUppercase<"A" | "B">)
expectType<false>(T as IsUppercase<"a" | "b">)
expectType<boolean>(T as IsUppercase<"a" | "B">)

// #region 🧪 Genérico 'string':
expectType<boolean>(T as IsUppercase<string>)

// #region 🧪 Caso de 'any':
expectType<boolean>(T as IsUppercase<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as IsUppercase<never>)

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = IsUppercase<unknown>