import type { IsEqual } from "../guard";
import type { LiteralToPrimitive } from "../universal";

/**
 * Returns the object **`T`** with the literals of shallow properties widened to their equivalent primitive.
 *
 * ---
 * @template T The target object.
 * @category *`object`*
 *
 * @example
 * import type { Widen } from "tysuit"
 *
 * // 1️⃣ Literal object:
 * type A = Widen<{readonly a: 123, b?: "foo" | "bar"}> // { readonly a: number, b?: string}
 *
 * // 2️⃣ Array:
 * type B = Widen<[0, "foo"]> // [number, string]
 *
 * // 3️⃣ Non-objects:
 * type C = Widen<any> // any
 * type D = Widen<object> // object
 */
export type Widen<T extends object> = IsEqual<T, any> extends true? any : {[K in keyof T]: LiteralToPrimitive<T[K]>}