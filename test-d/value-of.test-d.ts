import { expectType } from 'tsd'
import { T, symbol } from './test-helpers'
import type { ValueOf } from '../index'


type FooBar = "foo" | "bar";

// #region 🧪 Padrão:
expectType<FooBar>(T as ValueOf<{ a: "foo", b: "bar" }>)
expectType<string | number>(T as ValueOf<{a: string, b: number}>)

// #region 🧪 Propriedade readonly:
expectType<FooBar>(T as ValueOf<{ readonly a: "foo", readonly b: "bar"}>)

// #region 🧪 Propriedade opcional:
expectType<FooBar | undefined>(T as ValueOf<{ readonly a?: "foo", b: "bar"}>)

// #region 🧪 Chave simbólica:
expectType<FooBar>(T as ValueOf<{ a: "foo", [symbol]: "bar" }>)
expectType<FooBar | undefined>(T as ValueOf<{ a: 'foo'; [symbol]?: 'bar' }>);

// #region 🧪 Chave numércia:
expectType<FooBar>(T as ValueOf<{0: "foo", 1: "bar"}>)

// #region 🧪 Objetos aninhados:
expectType<FooBar | {x: "buz"}>(T as ValueOf<{a: "foo", b: "bar", c: {x: "buz"}}>) // Não recursivo

// #region 🧪 Objeto vazio:
expectType<never>(T as ValueOf<[]>)

// #region 🧪 União de objetos:
expectType<FooBar>(T as ValueOf<{a: "foo"} | {b: "bar"}>)

// #region 🧪 Genérico <object>:
expectType<never>(T as ValueOf<object>)

// #region 🧪 Caso de any:
expectType<any>(T as ValueOf<any>)

// #region 🧪 Caso de never:
expectType<never>(T as ValueOf<never>)

//#region 🧪 Caso de array:
//ℹ️ Os testes para este caso se encontram em './value-of-@array.test-d.ts'

//#region 🧪 Caso de Set:
expectType<0 | 1 | 2>(T as ValueOf<Set<0 | 1 | 2>>)
expectType<[0, 1]>(T as ValueOf<Set<[0, 1]>>)

//#region Caso de ReadonlySet:
expectType<0 | 1 | 2>(T as ValueOf<ReadonlySet<0 | 1 | 2>>)

//#region 🧪 União de Set:
expectType<0 | 1 | FooBar>(T as ValueOf<Set<0 | 1> | Set<"foo" | "bar">>)

//#region 🧪 Caso de Map:
expectType<string | number>(T as ValueOf<Map<unknown, string | number>>)
expectType<FooBar>(T as ValueOf<Map<object, "foo" | "bar">>)

//#region 🧪 Caso de ReadonlyMap:
expectType<FooBar>(T as ValueOf<ReadonlyMap<unknown, "foo" | "bar">>)

//#region 🧪 União de Map:
expectType<FooBar | 0 | 1>(T as ValueOf<Map<unknown, "foo" | "bar"> | Map<any, 0 | 1>>)
