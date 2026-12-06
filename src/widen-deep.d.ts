import type { LiteralToPrimitive } from './literal-to-primitive';


/** @internal Alarga as propriedades de **`T`**  */
type _Props<T> = { [K in keyof T]: WidenDeep<T[K]> };

/** @internal Alarga recursivamente `Map`, `Set`, `Promise` e `PromiseLike` */
type _WidenObjects<T> = 'size' extends keyof T // filtro para Map e Set
      ? T extends ReadonlyMap<infer K, infer V>
        ? T extends Map<any, any> ? Map<WidenDeep<K>, WidenDeep<V>> : ReadonlyMap<WidenDeep<K>, WidenDeep<V>>
        : T extends ReadonlySet<infer E>
          ? T extends Set<any> ? Set<WidenDeep<E>> : ReadonlySet<WidenDeep<E>>
          : _Props<T>
      : 'then' extends keyof T // Filtro para promises e promise-like
        ? T extends Promise<infer V> ? Promise<WidenDeep<V>> : T extends PromiseLike<infer V>? PromiseLike<WidenDeep<V>>: _Props<T>
        : _Props<T>

/**
 * Returns **`T`** with property literals recursively widened to their equivalent primitive.
 * * Unlike [Widen](https://github.com/Walcygleicson/tysuit/blob/main/src/widen.d.ts), this one can also recursively widen types such as `Set<T>`, `Map<K, V>`, and `Promise<T>/PromiseLike<T>`.
 *
 * ---
 * @template T The target type.
 * @category `object`
 *
 * @example
 * import type { WidenDeep } from "tysuit"
 *
 * // 1️⃣ Nested objects:
 * type A = WidenDeep<{a: 123, readonly b: {foo: "hello"}}> // => {a: number, readonly b: {foo: string}}
 *
 * // 2️⃣ Nesting with arrays:
 * type B1 = WidenDeep<{a: 123, b: ["foo", "bar"]}> // => {a: number, b: [string, string]}
 * type B2 = WidenDeep<["hello", {foo: 123, bar: [true]}]> // => [string, {foo: number, bar: [boolean]}]
 *
 * // 3️⃣ Map and Set:
 * type C1 = WidenDeep<Map<[0 | 1], {a: "foo" | "bar"}>> // => Map<[number], {a: string}>
 * type C2 = WidenDeep<Set<[1, 2, 3]>> // => Set<[number, number, number]>
 *
 * // 4️⃣ Promise:
 * type D = WidenDeep<Promise<{user: "John"}>> // => Promise<{user: string}>
 *
 * // 5️⃣ 'object' and 'any' cases:
 * type E1 = WidenDeep<object> // => object
 * type E2 = WidenDeep<any> // => any
 */
export type WidenDeep<T> = T extends Function | Date | RegExp
  ? T
  : T extends object
    ? _WidenObjects<T>
    : LiteralToPrimitive<T>;