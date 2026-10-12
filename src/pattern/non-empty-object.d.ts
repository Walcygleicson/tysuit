/**
 * Forces an object literal to receive at least one of its properties, even if all of them are optional. Returns `never` for non-literals and empty object.
 *
 * ---
 * @template T The target object.
 * @category *`pattern > object`*
 *
 * @example
 * import type { NonEmptyObject } from "tysuit"
 *
 * type T = {foo?: number, bar?: number}
 *
 * const a: NonEmptyObject<T> =  {foo: 0} // ✅
 * const b: NonEmptyObject<T> =  {bar: 1} // ✅
 * const c: NonEmptyObject<T> = {} // ❌ Type '{}' is not assignable to type 'NonEmptyObject<T>'.
 */
export type NonEmptyObject<T> = T extends unknown
  ? {} extends T
    ? { [K in keyof T]: Required<Pick<T, K>> & Partial<Omit<T, K>> }[keyof T]
    : T & {}
  : never;
