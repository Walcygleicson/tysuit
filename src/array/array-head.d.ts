
/**
 * Extracts the first element of a tuple. Returns unknown if the tuple is empty.
 * 
 * ---
 * @template T The target tuple.
 * @category *`array`*
 * 
 * @example
 * import type { ArrayHead } from "tynest"
 * 
 * type A = ArrayHead<[string, number, boolean]> // string
 * type B = ArrayHead<[any?, number?]> // any
 * type C = ArrayHead<[]> // unknown
 * type D = ArrayHead<[...unknown[]]> // unknown
 */
export type ArrayHead<T extends readonly unknown[]> = T extends readonly [(infer H)?, ...any[]]
  ? H
  : unknown