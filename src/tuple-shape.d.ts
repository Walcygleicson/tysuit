import type { UnknownArray } from "./array-basics";

/**
 * Produces a generic copy of the shape of a tuple or array, preserving the same structure (length, optional positions, rest, readonly) but with all element types replaced by **`V`**, which defaults to `unknown`.
 *
 * ---
 * @template T The target tuple or array.
 * @template V The type of the copy's elements. Defaults to `unknown`.
 * @category `array`
 *
 * @example
 * import type { TupleShape } from "tysuit"
 *
 * // 1️⃣ Default:
 * type A = TupleShape<readonly [string, number]> // => readonly [unknown, unknown]
 *
 * // 2️⃣ Optional element:
 * type B = TupleShape<[string, number?]> // => [unknown, unknown?]
 *
 * // 3️⃣ Rest elements:
 * type C = TupleShape<[string, number, ...any[]]> // => [unknown, unknown, ...unknown[]]
 *
 * // 4️⃣ Copy with generically typed elements:
 * type D = TupleShape<[string, number?, ...boolean[]], any> // => [any, any?, ...any[]]
 *
 * // 5️⃣ any cases:
 * type E = TupleShape<any> // => unknown[]
 */
export type TupleShape<T extends UnknownArray, V = unknown> = { [K in keyof T]: V }