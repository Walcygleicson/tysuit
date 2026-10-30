import {expectType, expectNotType} from 'tsd'
import type { Infinity, NegativeInfinity, PositiveInfinity } from "../../src"

expectType<Infinity>(1e999 as Infinity)
expectType<Infinity>(1e1001 as Infinity)
expectType<Infinity>(1e309 as Infinity) // Limite
expectType<Infinity>(-1e456 as Infinity)
expectType<Infinity>(-1e+888 as Infinity)

//#region 🧪 Positivo:
expectType<PositiveInfinity>(1e999)
expectType<PositiveInfinity>(1e309)

//#region 🧪 Negativo:
expectType<NegativeInfinity>(-1e999)
expectType<NegativeInfinity>(-1e309)

//#region 🧪 Não esperado:
const positiveFinite = 1e308
const negativeFinite = -1e308

const positiveInfinity: PositiveInfinity = 1e999
const negativeInfinity: NegativeInfinity = -1e999
expectNotType<Infinity>(positiveFinite)
expectNotType<Infinity>(negativeFinite)

expectNotType<PositiveInfinity>(negativeFinite)
expectNotType<PositiveInfinity>(positiveFinite);
expectNotType<PositiveInfinity>(negativeInfinity)

expectNotType<NegativeInfinity>(negativeFinite)
expectNotType<NegativeInfinity>(positiveFinite)
expectNotType<NegativeInfinity>(positiveInfinity)