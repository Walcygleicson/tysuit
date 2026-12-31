import type { IsEqual } from './is-equal';

/**
 * Extracts the union of `readonly` keys from **`T`**.
 *
 * ---
 * @template T The type to inspect.
 * @category `object > union`
 *
 * @example
 * import type { ReadonlyKeysOf } from "tysuit"
 * 
 * // 1️⃣ Literal object:
 * type A1 = ReadonlyKeysOf<{readonly a: any, readonly b: any, c: any}> // => "a" | "b"
 * type A2 = ReadonlyKeysOf<{readonly a: any, b: any} | {readonly x: any, y: any}> // => "a" | "x"
 * 
 * // 2️⃣ 'object' generic:
 * type B = ReadonlyKeysOf<object> // => never
 * 
 * // 3️⃣ 'any' and 'never' case:
 * type C1 = ReadonlyKeysOf<any> // => any
 * type C2 = ReadonlyKeysOf<never> // => never
 */
export type ReadonlyKeysOf<T extends object> = unknown extends T
  ? T
  : T extends unknown
    ? keyof {
        [K in keyof T as IsEqual<{ [P in K]: T[K] }, { -readonly [P in K]: T[K] }> extends true
          ? never
          : K]: never;
      } &
        keyof T // Restringe o resultado às chaves originais.
    : never;