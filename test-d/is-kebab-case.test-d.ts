import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { IsKebabCase } from '../index'

// #region 🧪 Padrão:
// true:
expectType<true>(T as IsKebabCase<"a-b">)
expectType<true>(T as IsKebabCase<"abcd">)
expectType<true>(T as IsKebabCase<"123">)
expectType<true>(T as IsKebabCase<"1-a">)
expectType<true>(T as IsKebabCase<"#-a">)
expectType<true>(T as IsKebabCase<"a-b-c-d">)
expectType<true>(T as IsKebabCase<"2-3">)
expectType<true>(T as IsKebabCase<"#-@">)
expectType<true>(T as IsKebabCase<"hello+-world">) // como "+" não é um separador registrado, o tipo não o restringe
// false:
expectType<false>(T as IsKebabCase<"A-B">)
expectType<false>(T as IsKebabCase<"a-B">)
expectType<false>(T as IsKebabCase<"-ab">)
expectType<false>(T as IsKebabCase<"ab-">)
expectType<false>(T as IsKebabCase<"a--b">)
expectType<false>(T as IsKebabCase<"a- b">)
expectType<false>(T as IsKebabCase<"a-b_c">)
expectType<false>(T as IsKebabCase<"">)
expectType<false>(T as IsKebabCase<" ">)
expectType<false>(T as IsKebabCase<"-">)
expectType<false>(T as IsKebabCase<"a-b c">)
expectType<false>(T as IsKebabCase<"a-bcdeF">)
expectType<false>(T as IsKebabCase<" - ">)
expectType<false>(T as IsKebabCase<"- ">)
expectType<false>(T as IsKebabCase<" -">)
expectType<false>(T as IsKebabCase<"--">)


// #region 🧪 Interpolação:
expectType<boolean>(T as IsKebabCase<`a-${string}`>)
expectType<boolean>(T as IsKebabCase<`${string}-a`>)
expectType<boolean>(T as IsKebabCase<`${string}-${string}`>)
expectType<boolean>(T as IsKebabCase<`a-${number | undefined}`>) // Produz `a-${number}` | "a-undefined"
expectType<boolean>(T as IsKebabCase<`a${"-" | " "}b`>) // Produz "a-b" | "a b"
expectType<boolean>(T as IsKebabCase<`a${"-" | "_"}b`>)

// #region 🧪 Interpolação com 'any' e 'never':
expectType<boolean>(T as IsKebabCase<`a-${any}`>)
expectType<never>(T as IsKebabCase<`a-${never}`>)

// #region 🧪 União de strings:
expectType<true>(T as IsKebabCase<"a-b" | "c-d-e">)
expectType<false>(T as IsKebabCase<"a-b-" | "A-b">)
expectType<boolean>(T as IsKebabCase<"a-b" | "A-B">)

// #region 🧪 Genérico 'string':
expectType<boolean>(T as IsKebabCase<string>)

// #region 🧪 Caso de 'any':
expectType<boolean>(T as IsKebabCase<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as IsKebabCase<never>)

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = IsKebabCase<unknown>