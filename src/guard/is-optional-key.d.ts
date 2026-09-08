import type { IfAnyOrNever } from "../logic";

/**
 * Tests whether a key of **`T`** is optional and returns a boolean literal. For a union of keys it returns true only when all keys are optional, otherwise it returns false.
 *
 * ---
 * @template T Target object.
 * @template K Key or union of keys of **`T`**.
 * @category *`guard > object`*
 * 
 * @example
 * import type { IsOptionalKey } from "tysuit"
 * 
 * type T = {a?: boolean, b: boolean}
 * 
 * type A = IsOptionalKey<T, "a"> // true
 * type B = IsOptionalKey<T, "b"> // false
 * type C = IsOptionalKey<T, "a" | "b"> // false
 */
export type IsOptionalKey<T, K extends keyof T> = IfAnyOrNever<K, false, {} extends Pick<T, K> ? true : false>