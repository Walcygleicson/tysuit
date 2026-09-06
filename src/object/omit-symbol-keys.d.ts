/**
 * Omits all shallow-level symbolic keys from a type.
 *
 * ---
 * @template T The type whose *`[x: symbol]`* keys will be omitted. Also supports a union of types.
 * @category *`object`*
 * 
 * @example
 * import type { OmitSymbolKeys } from "tynest"
 * 
 * const SYM = Symbol()
 * 
 * type A = OmitSymbolKeys<{ a: string, b: number, [SYM]: boolean }> // {a: string, b: number}
 *
 */
export type OmitSymbolKeys<T extends object> = T extends any
  ? { [K in keyof T as K extends symbol ? never : K]: T[K] }
  : never;
