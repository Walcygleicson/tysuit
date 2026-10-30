import {expectType} from 'tsd'
import type { IntRange } from "../../src"

const number = 0 as number
const never = undefined as never

//#region 🧪 Range positivo sem pulo:
expectType<IntRange<0, 2>>(1 as 0 | 1 | 2)

//#region 🧪 Range positivo com pulo:
expectType<IntRange<0, 10, 3>>(8 as 0 | 4 | 8)
expectType<IntRange<0, 2, number>>(2 as 0 | 1 | 2) // Pulo genérico não afeta nada.

//#region 🧪 Range negativo sem pulo:
expectType<IntRange<-1, 2>>(-1 as -1 | 0 | 1 | 2)

//#region 🧪 Range negativo com pulo:
expectType<IntRange<-1, 10, 3>>(7 as -1 | 3 | 7)

//#region 🧪 Range float (Não suportado - deve retornar never):
expectType<IntRange<1.5, 1>>(never)

//#region 🧪 Uso de genérico number (deve retornar number):
expectType<IntRange<1, number>>(number)
expectType<IntRange<number, number>>(number)
expectType<IntRange<number, 1>>(number)


//#region 🧪 Deve retornar never:
expectType<IntRange<2, -1>>(never) // Ordem de range ivertido
expectType<IntRange<1, any>>(never)
expectType<IntRange<1, never>>(never)
expectType<IntRange<0, 1, -1>>(never)
expectType<IntRange<0, 5, 1.5>>(never)
expectType<IntRange<0, 1, never>>(never)
expectType<IntRange<0, 1, any>>(never)
expectType<IntRange<any, any, any>>(never)
