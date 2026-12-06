import type { TypedArray } from "../index"

//#region 🧪  Valid:
const _1: TypedArray = new Int8Array
const _2: TypedArray = new Uint8Array
const _3: TypedArray = new Uint8ClampedArray
const _4: TypedArray = new Int16Array
const _5: TypedArray = new Uint16Array
const _6: TypedArray = new Int32Array
const _7: TypedArray = new Uint32Array
const _8: TypedArray = new Float32Array
const _9: TypedArray = new Float64Array
const _10: TypedArray = new BigInt64Array
const _11: TypedArray = new BigUint64Array

//#region 🧪 Invalid:
//@ts-expect-error
const _01: TypedArray = new ArrayBuffer
//@ts-expect-error
const _02: TypedArray = new DataView
//@ts-expect-error
const _03 :TypedArray = new SharedArrayBuffer