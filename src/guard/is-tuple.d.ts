import type { ArrayLength } from "../array";

/**
 * Validates whether an array is a tuple (only considers tuples with a fixed defined length) 
 * and returns a boolean.
 * 
 * ---
 * @template T The array/tuple to validate.
 * @category Array
 * 
 * @example
 * import type { IsTuple } from "tybox"
 * 
 * type A = IsTuple<[string, number]> // true
 * type B = IsTuple<(string | number)[]> // false
 * type C = IsTuple<[string, ...number[]]> // false (variable length)
 * type D = IsTuple<[string, number?]> // true
 */
export type IsTuple<T extends readonly unknown[]> = number extends ArrayLength<T> ? false : true;
