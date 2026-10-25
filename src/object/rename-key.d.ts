type _IsWideKey<NK> = string extends NK
  ? true
  : number extends NK
    ? true
    : symbol extends NK
      ? true
      : false;

/**
 * Renames a key of an object **`T`**.
 *
 * ---
 * @template T The target object.
 * @template A The old key.
 * @template B The new key.
 *
 * @example
 * import type { RenameKey } from "tysuit"
 *
 * type T = {a: any, b?: any, readonly c: any}
 *
 * // 1️⃣ Rename a single key:
 * type A = RenameKey<T, "a", "foo"> // {foo: any, b?: any, readonly c: any}
 *
 * // 2️⃣ Rename multiple keys:
 * type B = RenameKey<T, "a" | "b", "foo" | "bar"> // {foo: any, bar?: any, readonly c: any} (⚠️ readonly is lost)
 *
 * // 3️⃣ Single key against union of keys case:
 * type C = RenameKey<T, "a", "foo" | "bar"> // {foo: any, bar: any, b?: any, c?: any} (all members become keys inheriting the type of "a")
 */
export type RenameKey<T, A extends keyof T, B extends PropertyKey> = {
  [K in keyof T as K extends A
    ? B
    : K extends B
      ? _IsWideKey<B> extends true
        ? K
        : never
      : K]: T[K];
};