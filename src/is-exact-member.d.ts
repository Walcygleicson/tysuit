import type { IsEqual } from "./is-equal";

/**
 * Returns `true` if **`U`** is present as an exact member of **`T`**.
 *
 * ---
 * @template T The union of types.
 * @template U The type to search for.
 * @category `union`
 *
 * @example
 * import type { IsExactMember } from "tysuit"
 *
 * // 1️⃣ Common case:
 * type A1 = IsExactMember<"foo" | 1, string> // => false ('string' is not exactly equal to "foo")
 * type A2 = IsExactMember<"foo" | 1, "foo"> // => true
 *
 * // 2️⃣ Union against union:
 * type B1 = IsExactMember<"foo" | 1, "foo" | number> // => boolean ("foo" is exactly equal in both, but 'number' and 1 are not, which produces 'true | false')
 * type B2 = IsExactMember<"foo" | 1, "foo" | 1> // => true
 *
 * // 3️⃣ 'boolean' case:
 * type C1 = IsExactMember<boolean, true> // => true (note that 'boolean' is actually the union 'true | false', so 'true' is an exact member of 'boolean')
 * type C2 = IsExactMember<true, boolean> // => boolean (in this case 'true' is an exact member of both, but 'false' is absent in 'T', which produces 'true | false')
 *
 * // 4️⃣ 'any' case:
 * type D1 = IsExactMember<string | number, any> // => false
 * type D2 = IsExactMember<any, any> // => true
 *
 * // 5️⃣ 'never' case:
 * type E1 = IsExactMember<string | number | never, never> // => false (TS absorbs 'never' from any union, so 'string | number' remains for comparison)
 * type E2 = IsExactMember<never, never> // => false ('never' is the empty union, so it has no members)
 */
export type IsExactMember<T, U> = [U] extends [never]
  ? false
  : U extends unknown
    ? [U] extends [T]
      ? true extends (T extends unknown ? IsEqual<T, U> : never) ? true : false
      : false
    : never;