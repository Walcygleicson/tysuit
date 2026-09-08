import type { _FilterOnlyKey } from "../_internal/_filter-optional-key";

/**
 * Omits all required properties from **`T`**.
 *
 * ---
 * @template T The base type to be filtered.
 * @category *`object`*
 * 
 * @example
 * import type { OmitRequired } from "tysuit"
 *
 * type A = OmitRequired<{ a: string; b: boolean; c?: number }> // { c?: number }
 */
export type OmitRequired<T> = _FilterOnlyKey<"optional", T>
