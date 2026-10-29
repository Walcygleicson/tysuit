/**
 * Extracts the union of the property values of **`T`**.
 *
 * ---
 * @template T The target object.
 * @category *`object > union`*
 *
 * @example
 * import type { ValueOf } from "tysuit"
 *
 * // 1️⃣ Literal objects:
 * type A = ValueOf<{a: "apple", b: "tomato", c: "mango"}> // "apple" | "tomato" | "mango"
 * type B = ValueOf<{a: "apple" | "tomato", b: number}> // "apple" | "tomato" | number
 *
 * // 2️⃣ Union of objects:
 * type C = ValueOf<{a: "apple"} | {b: "tomato"} | {c: "mango"}> // "apple" | "tomato" | "mango"
 *
 * // 3️⃣ Empty object:
 * type D = ValueOf<{}> // never
 */
export type ValueOf<T extends object> = T extends unknown ? T[keyof T] : never;
