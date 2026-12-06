// 📦 UnknownArray - ArrayLength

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