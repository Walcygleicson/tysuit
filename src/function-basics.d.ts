// 📦 AnyFunction - AsyncFunction - AsyncReturnType

/**
 * Represents any function that returns **`T`**, or the default `any`, and receives the parameters described by the tuple **`P`**, or the default `any[]`.
 *
 * ---
 * @template T The return type. The default is `any`.
 * @template P The tuple of parameters. The default is `any[]`.
 * @category `pattern > function`
 *
 * @example
 * import type { AnyFunction } from "tysuit"
 *
 * // 1️⃣ Default:
 * const a: AnyFunction = function(): void {}
 *
 * // 2️⃣ Valid typed return:
 * const b: AnyFunction<string> = function(): string {return "hello"}
 *
 * // 3️⃣ Invalid typed return:
 * const c: AnyFunction<string> = function(): void {} // Error: Type '() => void' is not assignable to type 'AnyFunction<string>'...
 *
 * // 4️⃣ Valid typed parameter:
 * const d: AnyFunction<void, string[]> = function(a: string): void {}
 *
 * // 5️⃣ Invalid typed parameter:
 * const e: AnyFunction<void, string[]> = function(a: number): void {} // Error: Type '(a: number) => void' is not assignable to type 'AnyFunction<void, string[]>'...
 */
export type AnyFunction<T = any, P extends readonly unknown[] = any[]> = (...args: P) => T;

/**
 * Represents an asynchronous function that resolves to **`T`**, or the default `unknown`, and receives the parameters described by the tuple **`P`**, which defaults to `any[]`.
 *
 * ---
 * @template T The type resolved by the promise. Defaults to `unknown`.
 * @template P The function's parameter tuple. Defaults to `any[]`.
 * @category `pattern > function`
 *
 * @example
 * import type { AsyncFunction } from "tysuit"
 *
 * const promise = new Promise(()=>{})
 *
 * // 1️⃣ Default:
 * const a: AsyncFunction = function(){return promise}
 *
 * // 2️⃣ Valid resolved type:
 * const b: AsyncFunction<number[]> = async function() {return promise as Promise<[0, 1, 2]>}
 *
 * // 3️⃣ Invalid resolved type:
 * const c: AsyncFunction<number[]> = async function() {return promise as Promise<[0, 1, "foo"]>} // Error: Type '() => Promise<[0, 1, "foo"]>' is not assignable to type 'AsyncFunction<number[]>'...
 *
 * // 4️⃣ Valid typed parameter:
 * const d: AsyncFunction<unknown, [string, number]> = async function(a: string, b: number){return promise}
 *
 * // 5️⃣ Invalid typed parameter:
 * const e: AsyncFunction<unknown, [string, number]> = async function(a: string, b: boolean){return promise} // Error: Type '(a: string, b: boolean) => Promise<unknown>' is not assignable to type 'AsyncFunction<unknown, [string, number]>'...
 */
export type AsyncFunction<T = unknown, P extends readonly unknown[] = any[]> = (...args: P) => PromiseLike<T>

/**
 * Extracts the resolved type returned by an asynchronous function. Unlike the native `ReturnType`, it unwraps `Promise<T>/PromiseLike<T>` and returns only `T`.
 *
 * ---
 * @template F The asynchronous function.
 * @category `function`
 *
 * @example
 * import type { AsyncReturnType } from "tysuit"
 *
 * // 1️⃣ Comparison with native 'ReturnType':
 * type A1 = AsyncReturnType<() => Promise<{user: string, id: number}>> // => {user: string, id: number}
 * type A2 = ReturnType<() => Promise<{user: string, id: number}>> // => Promise<{user: string, id: number}>
 *
 * // 2️⃣ 'any' and 'never' case:
 * type B1 = AsyncReturnType<any> // => any
 * type B2 = AsyncReturnType<never> // => never
 */
type AsyncReturnType<F extends AsyncFunction> = Awaited<ReturnType<F>>