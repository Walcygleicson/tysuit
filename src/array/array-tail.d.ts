import type { IsReadonlyArray } from "../guard";

/**
 * Extracts all elements of a array except the first one, and returns them in a new tuple.
 * 
 * ---
 * @template T The target array.
 * @category *`array`*
 * 
 * @example
 * import type { ArrayTail } from "tysuit"
 * 
 * type A = ArrayTail<[string, number, boolean]> // [number, boolean]
 * type B = ArrayTail<any[]> // any[]
 * type C = ArrayTail<readonly [any, ...string[]]> // readonly string[]
 */
export type ArrayTail<T extends readonly unknown[]> = T extends readonly [any?, ...infer Rest extends readonly unknown[]]
  ? IsReadonlyArray<T> extends true ? Readonly<Rest> : Rest
  : [];
