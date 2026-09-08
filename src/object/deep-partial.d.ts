import type { NonRecursive } from '../union';

/**
 * Makes all members of **`T`** optional recursively.
 *
 * ---
 * @template T The target type.
 * @category *`object`*
 *
 * @example
 * import type { DeepPartial } from "tysuit"
 * 
 * type T = { x: { name: string, age: number } }
 * type A = DeepPartial<T> // { x?: { name?: string, age?: number } }
 */
export type DeepPartial<T> = T extends NonRecursive
  ? T
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T
