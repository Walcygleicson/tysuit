/**
 * Represents a generic function that accepts any number of parameters of any type and returns **`T`**, which defaults to `any`.
 *
 * ---
 * @template T The return type. The default is `any`.
 * @category *`pattern > function`*
 *
 * @example
 * import type { AnyFunction } from "tysuit"
 *
 * // 1️⃣ Common example:
 * const a: AnyFunction = function(a: string): any {}
 *
 * // 2️⃣ Typed return:
 * // Valid:
 * const b: AnyFunction<number> = function(...args: any[]): number {}
 * // Invalid:
 * const c: AnyFunction<number> = function(...args: any[]): string {} //
 */
export type AnyFunction<T = any> = (...args: any[]) => T;
