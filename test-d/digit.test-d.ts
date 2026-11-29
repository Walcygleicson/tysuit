import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { Digit } from '../index'

type D = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

// #region 🧪 Padrão:
expectType<D>(T as Digit)

//#region 🧪 Expera erro:
//@ts-expect-error
const _1: Digit = -1
//@ts-expect-error
const _2: Digit = 1.5
//@ts-expect-error
const _3 :Digit = 10