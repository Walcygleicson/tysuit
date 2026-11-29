import { expectType, expectNotType } from 'tsd'
import { T } from './test-helpers'
import type { Infinity } from '../index'

// #region 🧪 Válido:
expectType<1e309 | -1e309>(T as Infinity);
expectType<1e999 | -1e999>(T as Infinity);

//#region 🧪 Inválido - finito:
expectNotType<1e206>(T as Infinity);
expectNotType<1e307>(T as Infinity);
expectNotType<-1e304>(T as Infinity)

//#region 🧪 Expera erro:
//@ts-expect-error
const _1: Infinity = 1e300; // Finito
//@ts-expect-error
const _2: Infinity = -9999099; // Finito
//@ts-expect-error
const _3: Infinity = 2;