// 📦 UnknownArray - ArrayLength - ElementOf

/**
 * Represents an `array` of unknown length and element types.
 *
 * ---
 * @category `pattern > array`
 */
export type UnknownArray = readonly unknown[];

//________________________________________________

/**
 * Returns the length of an `array` or `tuple`.
 *
 * ---
 * @category `array`
 */
export type ArrayLength<T extends UnknownArray> = T['length'];

//___________________________________________________

/**
 * Extracts the union of the element types of a `tuple` or `array`.
 *
 * ---
 * @template T The target tuple or array.
 * @category `array > union`
 *
 * @example
 * import type { ElementOf } from "tysuit"
 *
 * // 1️⃣ Fixed tuple:
 * type A1 = ElementOf<[1, 2, 3]> // => 1 | 2 | 3
 * type A2 = ElementOf<[1, 2, string?]> // => 1 | 2 | string | undefined
 * type A3 = ElementOf<[0, 1, ...string[]]> // => 0 | 1 | string
 * type A4 = ElementOf<string[]> // => string
 *
 * // 2️⃣ Empty array:
 * type B = ElementOf<[]> // => never
 *
 * // 3️⃣ 'any' and 'never' case:
 * type C1 = ElementOf<any> // => any
 * type C2 = ElementOf<never> // => never
 */
export type ElementOf<T extends UnknownArray> = T[number];