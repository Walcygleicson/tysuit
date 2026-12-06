import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { IsLowercase } from '../index'

// #region 🧪 Padrão:
expectType<true>(T as IsLowercase<"hello">)
expectType<false>(T as IsLowercase<"HELLO">)
expectType<false>(T as IsLowercase<"HELLo">)

//#region 🧪 Espaços em branco:
expectType<true>(T as IsLowercase<" hello ">)
expectType<false>(T as IsLowercase<" HELLO ">)
expectType<false>(T as IsLowercase<" ">)

//#region 🧪 String vazia:
expectType<false>(T as IsLowercase<"">)

//#region 🧪 Dígitos:
expectType<true>(T as IsLowercase<"1hello">)
expectType<false>(T as IsLowercase<"1">)
expectType<false>(T as IsLowercase<"1Hello">)

//#region 🧪 Símbolos:
expectType<true>(T as IsLowercase<"+hello">)
expectType<false>(T as IsLowercase<"+HELLO">)
expectType<false>(T as IsLowercase<"+">)

//#region 🧪 Interpolação com 'string' e 'number':
expectType<boolean>(T as IsLowercase<`hello ${string}`>)
expectType<boolean>(T as IsLowercase<`hello ${Lowercase<string>}`>) // true? Resolver isso futuramente?
expectType<boolean>(T as IsLowercase<`hello ${Uppercase<string>}`>) // false? Também resolver isso?
expectType<boolean>(T as IsLowercase<`hello ${number}`>)
expectType<true>(T as IsLowercase<`hello ${123}`>)
expectType<true>(T as IsLowercase<`hello ${Lowercase<"WORLD">}`>)
const s = "WORLD" as any
expectType<boolean>(T as IsLowercase<`hello ${typeof s}`>)

//#region 🧪 Interpolação com 'boolean' e 'bigint':
expectType<true>(T as IsLowercase<`hello ${true}`>)
expectType<true>(T as IsLowercase<`hello ${false}`>)
expectType<true>(T as IsLowercase<`hello ${boolean}`>)
expectType<true>(T as IsLowercase<`hello ${12n}`>)
expectType<boolean>(T as IsLowercase<`hello ${bigint}`>)
expectType<false>(T as IsLowercase<`HELO ${string}`>)
expectType<false>(T as IsLowercase<`${string} Hello`>)
expectType<boolean>(T as IsLowercase<`${string} hello`>)

//#region 🧪 Interpolação com 'any' e 'never':
expectType<boolean>(T as IsLowercase<`hello ${any}`>)
expectType<never>(T as IsLowercase<`hello ${never}`>)

//#region 🧪 Interpolação de string com null e undefined:
expectType<true>(T as IsLowercase<`hello ${null}`>)
expectType<true>(T as IsLowercase<`hello ${undefined}`>)
expectType<false>(T as IsLowercase<`Hello ${null}`>)

//#region 🧪 Interpolação com união de tipos:
expectType<true>(T as IsLowercase<`hello ${"x" | "y"}`>)
expectType<true>(T as IsLowercase<`hello ${"x" | "1"}`>) // "hellox" | "hello1"
expectType<boolean>(T as IsLowercase<`hello ${"x" | "X"}`>)

//#region 🧪 União de strings:
expectType<true>(T as IsLowercase<"a" | "b" | "c">)
expectType<false>(T as IsLowercase<"A" | "B" | "C">)
expectType<boolean>(T as IsLowercase<"a" | "B" | "c">)
expectType<boolean>(T as IsLowercase<"a" | (string & {})>)

//#region 🧪 Genérico 'string':
expectType<boolean>(T as IsLowercase<string>)
expectType<boolean>(T as IsLowercase<(string & {})>)

//#region 🧪 Caso de 'any':
expectType<boolean>(T as IsLowercase<any>)

//#region 🧪 Caso de 'never':
expectType<never>(T as IsLowercase<never>) // never?

//#region 🧪 Espera erro:
//@ts-expect-error
type _1 = IsLowercase<unknown>