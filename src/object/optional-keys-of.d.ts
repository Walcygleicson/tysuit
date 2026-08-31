import type { IsOptionalKey } from "../guard";

/**
 * Returns a union containing only the optional keys of **`T`**.
 *
 * @template T The base type to be filtered.
 * @category *`object > union`*
 * 
 * @example
 * import type { OptionalKeyOf } from "tynest"
 * 
 * type T = {name: string, age?: number, email?: string}
 * type A = OptionalKeyOf<T> // "age" | "email"
 */
export type OptionalKeysOf<T extends object> = { [K in keyof T]-?: IsOptionalKey<T, K> extends true ? K : never } [keyof T];
