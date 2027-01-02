import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { IsCamelCase } from '../index'

// #region 🧪 Padrão:
// true:
expectType<true>(T as IsCamelCase<"helloWorld">)
expectType<true>(T as IsCamelCase<"hello">)
expectType<true>(T as IsCamelCase<"hello123">)
expectType<true>(T as IsCamelCase<"a">)
expectType<true>(T as IsCamelCase<"helloWORLD">) // Aqui "WORLD" é lido como um acrônimo pelo tipo e é aceito, enquanto "HELLOWorld" é rejeitado
//false:
expectType<false>(T as IsCamelCase<"HELLOWorld">)
expectType<false>(T as IsCamelCase<"123">)
expectType<false>(T as IsCamelCase<"123hello">) // camelCase devem começar com letras
expectType<false>(T as IsCamelCase<"hello-World">) // Mistura de camelcase com kebab-case
expectType<false>(T as IsCamelCase<" helloWorld">)
expectType<false>(T as IsCamelCase<"hello World">)
expectType<false>(T as IsCamelCase<"helloWorld ">)
expectType<false>(T as IsCamelCase<"HelloWorld">) // PascalCase
expectType<false>(T as IsCamelCase<"helloWorld-">)
expectType<false>(T as IsCamelCase<"-helloWolrd">)
expectType<false>(T as IsCamelCase<"">)
expectType<false>(T as IsCamelCase<" ">)
expectType<false>(T as IsCamelCase<"!helloWorld">)
expectType<false>(T as IsCamelCase<"HTMLDivElement">)

// #region 🧪 Interpolação:
expectType<boolean>(T as IsCamelCase<`hello${string}`>)
expectType<boolean>(T as IsCamelCase<`${"hello" | "Hello"}World`>)

//#region 🧪 Intrísecos 'Lowercase', 'Uppercase' e 'Capitalize':
expectType<true>(T as IsCamelCase<`hello${Capitalize<"world">}`>)
expectType<true>(T as IsCamelCase<`${Lowercase<"Hello">}World`>)
expectType<false>(T as IsCamelCase<`${Uppercase<"hello">}World`>)
expectType<boolean>(T as IsCamelCase<`hello${Capitalize<string>}`>)

// #region 🧪 Interpolação com 'any' e 'never':
expectType<boolean>(T as IsCamelCase<`hello${any}`>)
expectType<never>(T as IsCamelCase<`hello${never}`>)

// #region 🧪 União de strings:
expectType<true>(T as IsCamelCase<"hello" | "helloWorld">)
expectType<false>(T as IsCamelCase<"HelloWorld" | "hello-">)
expectType<boolean>(T as IsCamelCase<"helloWorld" | "hello-">)

// #region 🧪 Genérico 'string':
expectType<boolean>(T as IsCamelCase<string>)

// #region 🧪 Caso de 'any':
expectType<boolean>(T as IsCamelCase<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as IsCamelCase<never>)

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = IsCamelCase<unknown>