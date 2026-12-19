import type { TypedArray } from "./typed-array";
/**
 * A union of types that should not be traversed or expanded in recursive operations.
 * 
 * ---
 * @category `object > union`
 */
export type NonRecursive =
    | Function
    | Date
    | RegExp
    | Map<unknown, unknown>
    | Set<unknown>
    | WeakMap<WeakKey, unknown>
    | WeakSet<WeakKey>
    | Promise<unknown>
    | Error
    | ArrayBuffer
    | DataView
    | TypedArray
    | SharedArrayBuffer