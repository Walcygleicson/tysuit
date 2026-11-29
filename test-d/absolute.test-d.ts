import { expectType } from "tsd"
import { T } from "./test-helpers"
import type { Absolute } from "../index"

//#region 🧪 Inteiro negativo:
expectType<1>(T as Absolute<-1>)

//#region 🧪 Inteiro positivo:
expectType<123>(T as Absolute<123>)

//#region 🧪 Float negativo:
expectType<1.5>(T as Absolute<-1.5>)
expectType<0.00001>(T as Absolute<-0.00001>)

//#region 🧪 Float positivo:
expectType<1.5>(T as Absolute<1.5>)

//#region 🧪 Ifinito positivo:
expectType<1e+999>(T as Absolute<1e+999>)

//#region 🧪 Infinito negativo:
expectType<1e+999>(T as Absolute<-1e+999>)

//#region 🧪 Zero:
expectType<0>(T as Absolute<0>)
expectType<0>(T as Absolute<0.0>)
expectType<0>(T as Absolute<-.0>)
expectType<0>(T as Absolute<-0>)

//#region 🧪 União de number inteiro:
expectType<1 | 2>(T as Absolute<-1 | -2>)
expectType<1 | 2>(T as Absolute<-1 | 2>)

//#region 🧪 União de number float:
expectType<1.2 | 5.1>(T as Absolute<-1.2 | -5.1>)
expectType<1.2 | 5.1>(T as Absolute<-1.2 | 5.1>)

//#region 🧪 bigint poitivo:
expectType<123n>(T as Absolute<123n>)

//#region 🧪 bigint genativo:
expectType<123n>(T as Absolute<-123n>)

//#region 🧪 União de bigint:
expectType<1n | 2n>(T as Absolute<-1n | -2n>)
expectType<1n | 2n>(T as Absolute<-1n | 2n>)

//#region 🧪 União mista:
expectType<1n | 1.5 | 5>(T as Absolute<-1n | -1.5 | -5>)
expectType<number | bigint>(T as Absolute<number | bigint>)
expectType<1 | 1e+999>(T as Absolute<-1 | -1e+999>)

//#region 🧪 Genérico 'number':
expectType<number>(T as Absolute<number>)

//#region 🧪 Genérico 'bigint':
expectType<bigint>(T as Absolute<bigint>)

//#region 🧪 Caso de 'any':
expectType<any>(T as Absolute<any>)

//#region 🧪 Caso de 'never':
expectType<never>(T as Absolute<never>)

//#region 🧪 @ts-expect-error:
//@ts-expect-error
type A = Absolute<unknown>

//@ts-expect-error
type B = Absolute<"2">

//@ts-expect-error
type C = Absolute<-1 | "hello">