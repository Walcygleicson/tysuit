//______________________________ [ UnknownArray ] ______________________________
/**
 * Represents an `array` of unknown length and element types.
 *
 * ---
 * @category `pattern > array`
 */
export type UnknownArray = readonly unknown[];

//______________________________ [ ArrayLength ] ______________________________

/**
 * Returns the length of an `array` or `tuple`.
 *
 * ---
 * @category `array`
 */
export type ArrayLength<T extends UnknownArray> = T['length'];

//______________________________ [ NonEmptyArray ] ______________________________

/**
 * Represents an non-empty `array` that must contain at least one element of type **`T`**.
 *
 * ---
 * @template T The type of the elements. Defaults to `unknown`.
 * @category `array > pattern`
 */
export type NonEmptyArray<T = unknown> = [T, ...T[]];