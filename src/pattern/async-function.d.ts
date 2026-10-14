/**
 * Represents an unknown asynchronous function. Optionally allows typing the resolved value **`T`** and the parameters **`P`**.
 *
 * ---
 * @template T The type resolved by the promise. Defaults to `unknown`.
 * @template P The function's parameter tuple. Defaults to `unknown[]`.
 * @category *`pattern > function`*
 *
 * @example
 * import type { AsyncFunction } from "tysuit"
 * type T = {id: number, user: string} // Represents the type resolved by the promise.
 *
 * type A = AsyncFunction // (...args: unknown[]) => PromiseLike<unknown>
 * type B = AsyncFunction<T> // (...args: unknown[]) => PromiseLike<T>
 * type C = AsyncFunction<T, string[]> // (...args: string[]) => PromiseLike<T>
 */
export type AsyncFunction<T = unknown, P extends readonly unknown[] = unknown[]> = (...args: P) => PromiseLike<T>