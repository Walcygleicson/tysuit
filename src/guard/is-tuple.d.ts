import type { ArrayLength } from "../array";
import type { IsNever } from "./is-never";

/**
 * Validates whether an array is a tuple (only considers tuples with a fixed defined length) 
 * and returns a boolean.
 * 
 * ---
 * @template T The array to validate.
 * @category *`guard > array`*
 * 
 * @example
 * import type { IsTuple } from "tysuit"
 * 
 * type A = IsTuple<[string, number]> // true
 * type B = IsTuple<(string | number)[]> // false
 * type C = IsTuple<[string, ...number[]]> // false (variable length)
 * type D = IsTuple<[string, number?]> // true
 */
export type IsTuple<T extends readonly unknown[]> = IsNever<T> extends true? false : number extends ArrayLength<T> ? false : true;
