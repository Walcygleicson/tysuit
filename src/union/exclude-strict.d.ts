import type { IsEqual } from "../guard";

/**
 * Retorna `true` se **`T`** for estritamente igual a algum membro de **`U`**, caso contrário, `false`.
 * 
 * @internal
 * @private
 */
type _MemberEquals<T, U> = U extends unknown ? IsEqual<T, U> : never;

/**
 * Excludes from **`T`** only those members that are strictly equal to **`U`**. Unlike the native `Exclude`, which excludes based on assignability (also removing subtypes).
 *
 * ---
 * @template T The target union.
 * @template U The types to exclude.
 * @category *`union`*
 *
 * @example
 * import type { ExcludeStrict } from "tysuit"
 *
 * // # Comparison ExcludeStrict vs. Exclude.
 *
 * type T = "a" | "b" | number
 *
 * // 1️⃣ Exclude 'string' from 'T':
 * type A1 = ExcludeStrict<T, string> // "a" | "b" | number (nothing to exclude; no member is strictly equal to 'string')
 * type A2 = Exclude<T, string> // number (excludes subtypes of 'string')
 *
 * // 2️⃣ Exclude "a" from 'T' (same result):
 * type B1 = ExcludeStrict<T, "a"> // "b" | number
 * type B2 = Exclude<T, "a"> // "b" | number
 *
 * // 3️⃣ Exclude 'any' from 'T':
 * type C1 = ExcludeStrict<T, any> // "a" | "b" | number (nothing to exclude; no member is strictly equal to 'any')
 * type C2 = Exclude<T, any> // never (excludes everything)
 */
export type ExcludeStrict<T, U> = T extends unknown
  ? true extends _MemberEquals<T, U>
    ? never
    : T
  : never;
