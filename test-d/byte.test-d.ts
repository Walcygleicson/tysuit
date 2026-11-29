import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { Byte } from '../index'


/** Produz a união dos literais de 0 a 255 */
type B<N extends number = 256, Acc extends number[] = []> =
  Acc["length"] extends N
    ? Acc[number]
    : B<N, [...Acc, Acc["length"]]>;

// #region 🧪 Padrão:
expectType<B>(T as Byte)

//#region 🧪 Expera erro:
//@ts-expect-error
const _1: Byte = -1
//@ts-expect-error
const _2: Byte = 256
//@ts-expect-error
const _3 :Byte = 1.5