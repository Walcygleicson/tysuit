import { expectType } from 'tsd'
import type { ValueOf } from "../../src"
import { any, never, string, symbol } from "../const"

type FooBar = "foo" | "bar";

// #region 🧪 Valores literais:
expectType<ValueOf<{ a: "foo", b: "bar" }>>("bar" as FooBar)
expectType<ValueOf<{ a: "foo", b: 123 }>>(123 as "foo" | 123)
expectType<ValueOf<{a: "foo" | "bar"}>>("bar" as FooBar)

// #region 🧪 Valores não literais:
expectType<ValueOf<{a: string, b: number}>>(string as string | number)

// #region 🧪 Propriedade readonly:
expectType<ValueOf<{readonly a: "foo", readonly b: "bar"}>>("bar" as FooBar)

// #region 🧪 Propriedade opcional:
expectType<ValueOf<{a?: "foo", b: "bar"}>>(undefined as FooBar | undefined)

// #region 🧪 Chave simbólica:
expectType<ValueOf<{[symbol]: "foo", b: "bar"}>>("foo" as FooBar)

// #region 🧪 Chave numércia:
expectType<ValueOf<{0: "foo", a: "bar"}>>("foo" as FooBar)

// #region 🧪 Objetos aninhados:
expectType<ValueOf<{a: "foo", b: "bar", c: {x: "buz"}}>>({x: "buz"} as FooBar | {x: "buz"}) // Não recursivo

// #region 🧪 Objeto vazio:
expectType<ValueOf<{}>>(never)

// #region 🧪 União de objetos:
expectType<ValueOf<{a: "foo"} | {b: "bar"}>>("bar" as FooBar)

// #region 🧪 Caso de array: ⚠️ Não funciona

// #region 🧪 Genérico <object>:
expectType<ValueOf<object>>(never)

// #region 🧪 Caso de any:
expectType<ValueOf<any>>(any)

// #region 🧪 Caso de never:
expectType<ValueOf<never>>(never)


