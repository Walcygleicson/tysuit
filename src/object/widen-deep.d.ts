import type { IsEqual } from '../guard';
import type { LiteralToPrimitive } from '../universal';

/**
 * Returns an object **`T`** with property literals recursively widened to their equivalent primitive.
 *
 * ---
 * @template T The target object.
 * @category *`object`*
 *
 * @example
 * import type { WidenDeep } from "tysuit"
 *
 * // 1️⃣ Nested objects:
 * type A = WidenDeep<{a: 123, readonly b: {foo: "hello"}}> // {a: number, readonly b: {foo: string}}
 *
 * // 2️⃣ Nesting with arrays:
 * type B = WidenDeep<{a: 123, b: ["foo", "bar"]}> // {a: number, b: [string, string]}
 * type C = WidenDeep<["hello", {foo: 123, bar: [true]}]> // [string, {foo: number, bar: [boolean]}]
 */
export type WidenDeep<T> =
  IsEqual<T, any> extends true
    ? any
    : T extends Function
      ? T
      : T extends object
        ? { [K in keyof T]: WidenDeep<T[K]> }
        : LiteralToPrimitive<T>;
