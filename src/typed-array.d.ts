/**
 * Represents the type of any native JavaScript `TypedArray`. Does not include `ArrayBuffer`, `DataView`, and `SharedArrayBuffer`.
 *
 * ---
 * @category `array > union`
 */
export type TypedArray =
  | Int8Array
  | Uint8Array
  | Uint8ClampedArray
  | Int16Array
  | Uint16Array
  | Int32Array
  | Uint32Array
  | Float16Array
  | Float32Array
  | Float64Array
  | BigInt64Array
  | BigUint64Array;