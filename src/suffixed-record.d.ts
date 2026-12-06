/**
 * Builds an object type whose keys include the suffix **`K`** and whose type is **`T`**.
 *
 * * ℹ️ Example `5` reports a TypeScript limitation regarding *literal template types* in the case of `SuffixedRecord<number>`, a limitation that does not occur in `PrefixedRecord<number>`.
 * * [🔗 TypeScript #57404](https://github.com/microsoft/TypeScript/issues/57404),
 * * [🔗 TypeScript #49839](https://github.com/microsoft/TypeScript/issues/49839),
 * * [🔗 TypeScript 4.3](https://github.com/microsoft/TypeScript-Website/blob/v2/packages/documentation/copy/en/release-notes/TypeScript%204.3.md)
 *
 * ---
 * @template K The key suffix.
 * @template T The type of the properties. Defaults to `any`.
 *
 * @example
 * import type { SuffixedRecord } from "tysuit"
 *
 * // 1️⃣ Default:
 * // Keys must end with "_".
 * const a1: SuffixedRecord<"_"> = {a_: 123, b_: "foo"} // Valid
 * const a2: SuffixedRecord<"_"> = {a: 123, b: "foo"} // Error
 *
 * // 2️⃣ Property type:
 * // Property values must be numbers.
 * const b1: SuffixedRecord<"_", number> = {a_: 123, b_: 321} // Valid
 * const b2: SuffixedRecord<"_", number> = {a_: "foo", b_: "bar"} // Error
 *
 * // 3️⃣ Template literal string:
 * // Keys must end with "_" followed by any number.
 * const c1: SuffixedRecord<`_${number}`, number> = {abc_0: 123, abc_1: 321} // Valid
 * const c2: SuffixedRecord<`_${number}`, number> = {abc_: 123} // Error
 *
 * // 4️⃣ Empty string suffix and 'never':
 * // No suffix - Accepts any key.
 * const d1: SuffixedRecord<""> = {a: 0, b: 1, c_: 2} // Valid
 * // Passing 'never' says the suffix should never happen, which results in a free type.
 * const d2: SuffixedRecord<never> = {a: 0, b: 1, c_: 2} // Valid
 *
 * // 5️⃣ Generic 'number' suffix:
 * // ⚠️ TypeScript limitation for this case.
 * const e1: SuffixedRecord<number> = {a0: 1} // Valid
 * const e2: SuffixedRecord<number> = {ab0: 1} // Error? (TypeScript analyzes only one initial character and expects the rest to be 'number')
 *
 * // 6️⃣ Generic 'string' and 'any' suffix:
 * // Keys without suffix restrictions.
 * const f1: SuffixedRecord<string> = {abc: 1} // Valid
 * const f2: SuffixedRecord<any> = {abc: 1} // Valid
 *
 * // 7️⃣ Symbol property:
 * // Suffixes and types do not apply to symbols.
 * const g1: SuffixedRecord<"_", number> = {[Symbol()]: "foo"} // Valid
 * const g2: SuffixedRecord<"_"> = {[Symbol()]: 1, a: 2} // Error
 */
export type SuffixedRecord<K extends string | number, T = any> = string extends K
  ? Record<string, T> // Ramo para o caso de chave "" quando K for definido como 'any'. Sem este, um objeto {"": 1} dá erro.
  : { [Key in `${string}${K}`]: T };