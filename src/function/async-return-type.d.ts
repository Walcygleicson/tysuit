import type { AsyncFunction } from "../pattern";

/**
 *Extracts the resolved type from the return of an asynchronous function. Unlike the native `ReturnType`, it unwraps `Promise<T>/PromiseLike<T>` to `T`.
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