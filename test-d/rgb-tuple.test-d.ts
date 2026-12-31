import type { RgbTuple } from '../index'

//#region 🧪 Válido:
const _0: RgbTuple = [89, 33, 21]

// #region 🧪 Array vazio:
//@ts-expect-error
const _1 :RgbTuple = []

// #region 🧪 Elemento rest:
//@ts-expect-error
const _2 :RgbTuple = [21, ...[1, 3, 4, 5]]

// #region 🧪 Valor negativo:
//@ts-expect-error
const _3: RgbTuple = [-1, 43, 5]

//#region 🧪 Valor float:
//@ts-expect-error
const _4: RgbTuple = [1.5, 43, 5]

//#region 🧪 Valor do canal fora do limite:
//@ts-expect-error
const _4: RgbTuple = [43, 5, 299]

//#region 🧪 Comprimento fora do limite:
//@ts-expect-error
const _5: RgbTuple = [54, 76]
//@ts-expect-error
const _6 :RgbTuple = [54, 123, 0, 32]

