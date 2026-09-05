import type { IfAnyOrNever } from "../logic";
import type { IsEqual } from "./is-equal";

/**
 * Testa se uma única chave K de T é readonly.
 * @private
 * */
type _ReadonlyKey<T, K extends keyof T> = IsEqual< { [P in K]: T[P] }, { -readonly [P in K]: T[P] }> extends true
    ? false
    : true;
  
/**
 * Tests whether a key of **`T`** is marked as `readonly` and returns a boolean literal. For a union of keys it returns true only when all keys are `readonly`, otherwise it returns false.
 * 
 * ---
 * @template T The target type to test.
 * @template K The key or union of keys of **`T`**.
 * @category *`guard > object`*
 * 
 * @example
 * import type { IsReadonlyKey } from "tynest"
 * 
 * type T = {a: number, readonly b: number, readonly c: number}
 * 
 * type A = IsReadonlyKey<T, "a"> // false
 * type B = IsReadonlyKey<T, "b"> // true
 * type C = IsReadonlyKey<T, "b" | "c"> // true (all readonly)
 * type D = IsReadonlyKey<T, "a" | "b"> // false (not all readonly)
 */
export type IsReadonlyKey<T, K extends keyof T> = IfAnyOrNever<K, false, (K extends any ? (_ReadonlyKey<T, K> extends false ? K : never) : never) extends never
    ? true
    : false>