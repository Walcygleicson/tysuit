import type { RgbaTuple } from '../index'

//#region 🧪 Válido:
const _0: RgbaTuple = [89, 33, 21, 0.1]
const _01: RgbaTuple = [32, 44, 9, 1]

// #region 🧪 Array vazio:
//@ts-expect-error
const _1 :RgbaTuple = []

// #region 🧪 Elemento rest:
//@ts-expect-error
const _2: RgbaTuple = [21, ...[1, 3, 4, 5]]

//#region 🧪 Canal de opacidade ausente:
//@ts-expect-error
const _21 :RgbaTuple = [32, 45, 200]

// #region 🧪 Valor negativo:
//@ts-expect-error
const _3: RgbaTuple = [-1, 43, 5, 1]
//@ts-expect-error
const _3a: RgbaTuple = [1, 23, 54, -0.5]

//#region 🧪 Valor float no canal de cor:
//@ts-expect-error
const _4: RgbaTuple = [1.5, 43, 5, 1]

//#region 🧪 Valor maior que 1 no canal de opacidade:
//@ts-expect-error
const __41 :RgbaTuple = [32, 45, 4, 3]

//#region 🧪 Valor do canal fora do limite:
//@ts-expect-error
const _4: RgbaTuple = [43, 5, 299, 1]

//#region 🧪 Comprimento fora do limite:
//@ts-expect-error
const _5: RgbaTuple = [54, 76]
//@ts-expect-error
const _6: RgbaTuple = [54, 123, 0, 0.1, 34]