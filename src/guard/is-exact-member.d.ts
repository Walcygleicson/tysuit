import type { IsEqual } from "../guard/is-equal";

/**
 * Returns `true` if **`U`** is present as an exact member of **`T`**.
 *
 * ---
 * @template T The union of types.
 * @template U The type to search for.
 *
 * @example
 * import type { IsExactMember } from "tysuit"
 *
 * // 1️⃣ Common case:
 * type A = IsExactMember<"foo" | 1, string> // false ('string' is not exactly equal to "foo")
 * type B = IsExactMember<"foo" | 1, "foo"> // true
 *
 * // 2️⃣ Union against union:
 * type C = IsExactMember<"foo" | 1, "foo" | number> // boolean ("foo" is exactly equal in both, but 'number' and 1 are not, which produces 'true | false')
 * type D = IsExactMember<"foo" | 1, "foo" | 1> // true
 *
 * // 3️⃣ 'boolean' case:
 * type E = IsExactMember<boolean, true> // true (note that 'boolean' is actually the union 'true | false', so 'true' is an exact member of 'boolean')
 * type F = IsExactMember<true, boolean> // boolean (in this case 'true' is an exact member of both, but 'false' is absent in 'T', which produces 'true | false')
 *
 * // 4️⃣ 'any' case:
 * type G = IsExactMember<string | number, any> // false
 * type H = IsExactMember<any, any> // true
 *
 * // 5️⃣ 'never' case:
 * type I = IsExactMember<string | number | never, never> // false (TS absorbs 'never' from any union, so 'string | number' remains for comparison)
 */
export type IsExactMember<T, U> = [U] extends [never]
  ? false
  : U extends unknown
    ? [U] extends [T]
      ? true extends (T extends unknown ? IsEqual<T, U> : never) ? true : false
      : false
    : never;