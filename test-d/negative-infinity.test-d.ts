import { expectType, expectNotType } from 'tsd'
import { T } from './test-helpers'
import type { NegativeInfinity } from '../index'


// > -1e+308 Finito
// < -1e+308 Infinito

// #region 🧪 Válido:
expectType<-1e309>(T as NegativeInfinity)
expectType<-1e+999>(T as NegativeInfinity)

//#region 🧪 Inválido - finito:
expectNotType<-1e+206>(T as NegativeInfinity)
expectNotType<-1e307>(T as NegativeInfinity)

//#region 🧪 Inválido - positivo:
expectNotType<1e+999>(T as NegativeInfinity)

//#region 🧪 Expera erro:
//@ts-expect-error
const _1: NegativeInfinity = -1e+300 // Finito
//@ts-expect-error
const _2: NegativeInfinity = 1e+999 // Infinito, mas positivo
//@ts-expect-error
const _3 :NegativeInfinity = -2

