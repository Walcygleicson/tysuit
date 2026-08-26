/**
 * Returns a union of all property values of **`T`**.
 * 
 * ---
 * @template T The target object.
 * @category *`object > union`*
 * 
 * @example
 * import type { ValueOf } from "tybox";
 * 
 * interface T { name: "John", age: 21, gender: "M" }
 * 
 * type A = ValueOf<T> // "John" | 21 | "M"
 */
export type ValueOf<T extends object> = T[keyof T]