/**
 * Returns a union of all property values of **`T`**.
 * 
 * ---
 * @template T The target object.
 * @category *`object > union`*
 * 
 * @example
 * import type { ValuesOf } from "tynest"
 * 
 * interface T { name: "John", age: 21, gender: "M" }
 * 
 * type A = ValuesOf<T> // "John" | 21 | "M"
 */
export type ValuesOf<T extends object> = T[keyof T]