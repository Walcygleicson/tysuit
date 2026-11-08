/**
 * Represents the set of valid types in `JSON` (RFC 8259 / ECMA-404).
 *
 * ---
 * @category *`pattern > union`*
 *
 * @example
 * import type { JSONValue } from "tysuit"
 *
 * // 1️⃣ Valid:
 * const a: JSONValue = "foo"
 * const b: JSONValue = 123
 * const c: JSONValue = [123, "foo"]
 * const d: JSONValue = {a: 123, b: "foo"}
 *
 * // 2️⃣ Invalid:
 * const e: JSONValue = Symbol()
 * const f: JSONValue = (...args: any[]): void => {}
 * const g: JSONValue = [new Date()]
 *
 */
export type JSONValue = JSONPrimitive | JSONArray | JSONObject;

/**
 * Represents the set of primitive types valid in `JSON` (RFC 8259 / ECMA-404).
 *
 * ---
 * @category *`pattern > union`*
 *
 * @example
 * import type { JSONPrimitive } from "tysuit"
 *
 * // 1️⃣ Valid:
 * const a: JSONPrimitive = 123
 * const b: JSONPrimitive = true
 * const c: JSONPrimitive = "text"
 * const d: JSONPrimitive = null
 *
 * // 2️⃣ Invalid:
 * const e: JSONPrimitive = Symbol()
 * const f: JSONPrimitive = (...args: any[]): void => {}
 * const g: JSONPrimitive = undefined
 */
export type JSONPrimitive = string | number | boolean | null;

/**
 * Represents an object with keys and values valid in `JSON` (RFC 8259 / ECMA-404).
 *
 * * Note: For optional properties, it is recommended to enable `exactOptionalPropertyTypes: true` in `tsconfig.json`. Without this flag, the `?` modifier implies `| undefined`, which is not a valid `JSON` value.
 *
 * ---
 * @category *`pattern`*
 *
 * @example
 * import type { JSONObject } from "tysuit"
 *
 * // 1️⃣ Valid:
 * const a: JSONObject = {a: 123, b: "text", c: []}
 *
 * // 2️⃣ Invalid:
 * const b: JSONObject = {[Symbol()]: 123}
 * const c: JSONObject = {fn: () => {}}
 * const d: JSONObject = {a: Symbol()}
 *
 * // 3️⃣ Caveats:
 * // With 'exactOptionalPropertyTypes: false' (default):
 * const e: JSONObject = {a: undefined} as {a?: number} // ⚠️ Passes
 * // With 'exactOptionalPropertyTypes: true':
 * const f: JSONObject = {a: undefined} as {a?: number} // Type { a: undefined; b: string; } is not assignable to type T with exactOptionalPropertyTypes: true. Consider adding undefined to the types of the target's properties.
 */
export type JSONObject = {
  readonly [k: string]: JSONValue;
  readonly [x: symbol]: never;
};

/**
 * Represents an array valid in `JSON`.
 *
 * ---
 * @category *`pattern`*
 *
 * @example
 * import type { JSONArray } from "tysuit"
 *
 * // 1️⃣ Valid:
 * const a: JSONArray = [1, "foo", true, null]
 * const b: JSONArray = [{a: 1, b: "foo"}, [true, null]]
 *
 * // 2️⃣ Invalid:
 * const c: JSONArray = [1, undefined]
 * const d: JSONArray = [1, Symbol()]
 * const e: JSONArray = [1, [2, {a: () => {}}]]
 */
export type JSONArray = readonly JSONValue[];