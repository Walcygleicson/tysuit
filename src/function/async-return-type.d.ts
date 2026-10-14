import type { AsyncFunction } from "../pattern";

/**
 * Returns the unwrapped resolved type from the return of an asynchronous function. Alternative to the native `ReturnType` type, which returns the type wrapped in `Promise<T>` or `PromiseLike<T>`.
 *
 * ---
 * @template F The asynchronous function.
 * @category *`function`*
 *
 * @example
 * import type { AsyncReturnType } from "tysuit"
 *
 * type AsyncFn<T> = (...args: any[]) => PromiseLike<T> // Any async function with a typed return.
 *
 * type A = AsyncReturnType<AsyncFn<string>> // string (instead of 'Promise<string>')
 */
type AsyncReturnType<F extends AsyncFunction> = Awaited<ReturnType<F>>