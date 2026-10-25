import type { IfAny } from "../logic";

/**
 * Replaces a key **`K`** of **`T`** with the properties of object **`O`**.
 *
 * ---
 * @template T The target object.
 * @template K The key to be replaced.
 * @template O The object whose properties will take the place of **`K`**.
 *
 * @category *`object`*
 *
 * @example
 * import type { ReplaceKey } from "tysuit"
 *
 * type T = {a: number, b?: boolean, readonly c: string}
 *
 * // 1️⃣ Single key:
 * type A = ReplaceKey<T, "c", {foo: string[]}> // {a: number, b?: boolean, foo: string[]} (the new property does not inherit readonly from key "c")
 *
 * // 2️⃣ Multiple replacement:
 * type B = ReplaceKey<T, "a" | "b", {readonly foo: any, readonly bar: any}> // {readonly c: string, readonly foo: any, readonly bar: any}
 *
 * // 3️⃣ Empty object:
 * type C = ReplaceKey<T, "a", {}> // {b?: boolean, readonly c: string} (nothing to replace, the key is simply removed)
 */
export type ReplaceKey<T, K extends keyof T, O extends object> =
  IfAny<T, any,
    IfAny<O, any,
      O extends unknown
        ? {
            [P in keyof (Omit<T, K | keyof O> & O)]:
              (Omit<T, K | keyof O> & O)[P];
          }
        : never
    >
  >