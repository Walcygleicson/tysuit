/**
 * Builds an object type whose keys include the prefix **`K`** and whose type is **`T`**.
 *
 * ---
 * @template K The key prefix.
 * @template T The type of the properties. Defaults to `any`.
 *
 * @example
 * import type { PrefixedRecord } from "tysuit"
 *
 * // 1️⃣ Default:
 * // Keys must start with "_".
 * const a1: PrefixedRecord<"_"> = {_a: 123, _b: "foo"} // Valid
 * const a2: PrefixedRecord<"_"> = {a: 123, b: "foo"} // Error
 *
 * // 2️⃣ Property type:
 * // Property values must be numbers.
 * const b1: PrefixedRecord<"_", number> = {_a: 123, _b: 321} // Valid
 * const b2: PrefixedRecord<"_", number> = {_a: "foo", _b: "bar"} // Error
 *
 * // 3️⃣ Template literal string:
 * // Keys must start with "_" followed by any number.
 * const c1: PrefixedRecord<`_${number}`, number> = {_0abc: 123, _1abc: 321} // Valid
 * const c2: PrefixedRecord<`_${number}`, number> = {_abc: 123} // Error
 *
 * // 4️⃣ Empty string prefix and 'never':
 * // No prefix - Accepts any key.
 * const d1: PrefixedRecord<""> = {a: 0, b: 1, _c: 2} // Valid
 * // Passing 'never' says the prefix should never happen, which results in a free type.
 * const d2: PrefixedRecord<never> = {a: 0, b: 1, _c: 2} // Valid
 *
 * // 5️⃣ Generic 'number' prefix:
 * // Keys must start with any digit.
 * const e1: PrefixedRecord<number> = {"0abc": 1} // Valid
 * const e2: PrefixedRecord<number> = {abc: 1} // Error
 *
 * // 6️⃣ Generic 'string' and 'any' prefix:
 * // Keys without prefix restrictions.
 * const f1: PrefixedRecord<string> = {abc: 1} // Valid
 * const f2: PrefixedRecord<any> = {abc: 1} // Valid
 *
 * // 7️⃣ Symbol property:
 * // Prefixes and types do not apply to symbols.
 * const g1: PrefixedRecord<"_", number> = {[Symbol()]: "foo"} // Valid
 * const g2: PrefixedRecord<"_"> = {[Symbol()]: 1, a: 2} // Error
 */
export type PrefixedRecord<
  K extends string | number,
  T = any,
> = string extends K
  ? Record<string, T> // Ramo para o caso de chave "" quando K for definido como 'any'. Sem este, um objeto {"": 1} dá erro.
  : { [Key in `${K}${string}`]: T };
