import type { Falsy } from './falsy';

/**
 * Removes the falsy types from a type union.
 *
 * ---
 * @template T Base type to be filtered.
 * @category *`union`*
 * @example
 * import type { Truthy } from "tysuit"
 * 
 * type Mix = true | 0 | 1 | null | undefined | "hello"
 * type OnlyTruthy = Truthy<Mix> // true | 1 | "hello"
 */
export type Truthy<T> = Exclude<T, Falsy>;
