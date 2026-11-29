import type { IsEqual } from "./is-equal";
import type { LiteralToPrimitive } from "./literal-to-primitive";

/**
 * Returns **`T`** with the literals of shallow properties widened to their equivalent primitive.
 *
 * ---
 * @template T The target object.
 * @category `object`
 *
 * @example
 * import type { Widen } from "tysuit"
 *
 * // 1️⃣ Literal object:
 * type A = Widen<{readonly a: 123, b?: "foo" | "bar"}> // => { readonly a: number, b?: string}
 *
 * // 2️⃣ Array:
 * type B = Widen<readonly [0, "foo"]> // => readonly [number, string]
 *
 * // 3️⃣ 'any' and 'object' cases:
 * type C1 = Widen<any> // => any
 * type C2 = Widen<object> // => object
 */
export type Widen<T extends object> = IsEqual<T, any> extends true? any : {[K in keyof T]: LiteralToPrimitive<T[K]>} 