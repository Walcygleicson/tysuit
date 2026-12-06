import type { UnknownArray } from "./array-basics";

/**
 * Extracts the type of the values of **`T`**. Works with `array`, `Map<K, V>`, and `Set<T>`.
 *
 * ---
 * @template T The target object.
 * @category `object > union`
 *
 * @example
 * import type { ValueOf } from "tysuit"
 *
 * // 1️⃣ Literal objects:
 * type A1 = ValueOf<{a: "apple", b: "tomato", c: "mango"}> // => "apple" | "tomato" | "mango"
 * type A2 = ValueOf<{a: "apple" | "tomato", b: number}> // => "apple" | "tomato" | number
 * type A3 = ValueOf<{a: "apple"} | {b: "tomato"} | {c: "mango"}> // => "apple" | "tomato" | "mango"
 * type A4 = ValueOf<{}> // => never
 *
 * // 2️⃣ Array:
 * type B1 = ValueOf<[1, 2, 3]> // => 1 | 2 | 3
 * type B2 = ValueOf<[1, 2, string?]> // => 1 | 2 | string | undefined
 * type B3 = ValueOf<string[]> // => string
 * type B4 = ValueOf<[]> // => never
 *
 * // 3️⃣ Set and Map:
 * type C1 = ValueOf<Set<string | number>> // => string | number
 * type C2 = ValueOf<Map<unknown, string | number>> // => string | number
 *
 * // 4️⃣ 'object', 'any', and 'never' case:
 * type D1 = ValueOf<object> // => never
 * type D2 = ValueOf<any> // => any
 * type D3 = ValueOf<never> // => never
 */
export type ValueOf<T extends object> = T extends UnknownArray
  ? T[number] // Para arrays
  : 'size' extends keyof T // Filtro para Map e Set
    ? T extends ReadonlyMap<any, infer V>
      ? V 
      : T extends ReadonlySet<infer E>
        ? E
        : T[keyof T]
    : T[keyof T];