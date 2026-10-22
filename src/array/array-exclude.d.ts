import type { IsAny, IsReadonlyArray } from "../guard";

type _Drop<T extends readonly unknown[], U, Acc extends unknown[] = []> = [Exclude<keyof T, keyof any[]>] extends [never]
  ? [Exclude<T[number], U>] extends [never]
    ? Acc
    : [...Acc, ...Exclude<T[number], U>[]]
  : T extends readonly [infer H, ...infer Rest]
    ? _Drop<
        Rest,
        U,
        [Exclude<H, U>] extends [never] ? Acc : [...Acc, Exclude<H, U>]
      >
    : T extends readonly [(infer H)?, ...infer Rest]
      ? _Drop<
          Rest,
          U,
          [Exclude<H, U>] extends [never] ? Acc : [...Acc, Exclude<H, U>?]
        >
  : Acc;

/** @internal Preserva readonly */
type _ExcludeType<T extends readonly unknown[], U> = T extends unknown
      ? IsReadonlyArray<T> extends true
        ? Readonly<_Drop<T, U>>
        : _Drop<T, U>
      : never;

/**
 * Removes from an array or tuple **`T`** all elements assignable to **`U`**.
 *
 * ---
 * @template T The array or tuple.
 * @template U The type to be excluded.
 * @category *`array`*
 *
 * @example
 * import type { ArrayExclude } from "tysuit"
 *
 * type Numbers = [0, 1, 2, 3]
 *
 * // 1️⃣ Exclude literal:
 * type A = ArrayExclude<Numbers, 1> // [0, 2, 3]
 * type B = ArrayExclude<Numbers, 1 | 2> // [0, 3]
 *
 * // 2️⃣ Exclude generic:
 * type C = ArrayExclude<[0, 1, "a", "b"], string> // [0, 1]
 * type D = ArrayExclude<Numbers, number> // [] (excludes everything)
 * type E = ArrayExclude<Numbers, any> // []
 * type F = ArrayExclude<any, any> // []
 */
export type ArrayExclude<T extends readonly unknown[], U> =
  IsAny<T> extends true
    ? (unknown extends U ? [] : any[])
    : _ExcludeType<T, U>