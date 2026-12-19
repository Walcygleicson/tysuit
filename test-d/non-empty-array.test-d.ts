import { expectAssignable, expectNotAssignable, expectType } from 'tsd'
import { T } from './test-helpers'
import type { NonEmptyArray } from '../index'


// #region 🧪 Tupla fixa:
expectAssignable<NonEmptyArray>([1])
expectAssignable<NonEmptyArray>([0, 1, 2])

// #region 🧪 Array genérico:
expectNotAssignable<NonEmptyArray>(T as number[])

// #region 🧪 Array vazio:
expectNotAssignable<NonEmptyArray>([])
expectNotAssignable<NonEmptyArray>(T as [] | [1])

// #region 🧪 Elemento opcional:
expectNotAssignable<NonEmptyArray>(T as [1?])

//#region 🧪 Elementos tipados:
expectAssignable<NonEmptyArray<string>>(["foo"])
expectNotAssignable<NonEmptyArray<string>>([1])

// #region 🧪 Espera erro:
//@ts-expect-error
const a: NonEmptyArray = [...[1]] // number[]
//@ts-expect-error
const b: NonEmptyArray = []
//@ts-expect-error
const c: NonEmptyArray = [] as [1?]
//@ts-expect-error
const d: NonEmptyArray<number> = ["foo"] // O elemento precisa ser do tipo number
//@ts-expect-error
const e: NonEmptyArray<number> = [1, 2, "foo"]  // Apenas elementos do tipo number
//@ts-expect-error
const f :NonEmptyArray = T as [] | [1]