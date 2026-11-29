import { expectType, expectNotType } from 'tsd'
import { T } from './test-helpers'
import type { PositiveInfinity } from '../index'


// < 1e+308 Finito
// > 1e+308 Infinito

// #region 🧪 Válido:
expectType<1e309>(T as PositiveInfinity)
expectType<1e+999>(T as PositiveInfinity)

//#region 🧪 Inválido - finito:
expectNotType<1e+206>(T as PositiveInfinity)
expectNotType<1e307>(T as PositiveInfinity)

//#region 🧪 Inválido - negativo:
expectNotType<-1e+999>(T as PositiveInfinity)

//#region 🧪 Expera erro:
//@ts-expect-error
const _1: PositiveInfinity = 1e+300 // Finito
//@ts-expect-error
const _2: PositiveInfinity = -1e+999 // Infinito, mas negativo
//@ts-expect-error
const _3 :PositiveInfinity = 2

