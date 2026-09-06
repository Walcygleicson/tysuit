import type { IsEqual } from "../guard";

/**
 * Omits all `readonly` properties from **`T`**.
 *
 * ---
 * @template T The base type to be filtered.
 * @category *`object`*
 *
 * @example
 * import type { OmitReadonly } from "tynest"
 * 
 * type T = { readonly a: number; readonly b: string; c: boolean }
 * type A = OmitReadonly<T> // {c: boolean }
 */
export type OmitReadonly<T> = {
  [K in keyof T as IsEqual< { [P in K]: T[P] }, { -readonly [P in K]: T[P] } > extends true
    ? K
    : never]: T[K]
};

