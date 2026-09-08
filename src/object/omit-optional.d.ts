import type { _FilterOnlyKey } from "../_internal/_filter-optional-key";

/**
 * Omits all optional properties from **`T`**.
 *
 * ---
 * @template T The base type to be filtered.
 * @category *`object`*
 * 
 * @example
 * import type { OmitOptional } from "tysuit"
 *
 * type A = OmitOptional<{ a: string; b?: boolean; c?: number }> // { a: string }
 */
export type OmitOptional<T> = _FilterOnlyKey<"required", T>
