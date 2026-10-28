/**
 * Returns the primitive of a literal **`T`**; otherwise, returns it unchanged.
 *
 * ---
 * @template T The target literal.
 * @category *`universal`*
 *
 * @example
 * import type { LiteralToPrimitive } from "tysuit"
 *
 * // 1️⃣ Literals:
 * type A = LiteralToPrimitive<"hello"> // string
 * type B = LiteralToPrimitive<123> // number
 * type C = LiteralToPrimitive<true> // boolean
 * type D = LiteralToPrimitive<123 | "hello"> // number | string
 *
 * // 2️⃣ Non-literals:
 * type E = LiteralToPrimitive<{a: number}> // {a: number}
 * type F = LiteralToPrimitive<null> // null
 * type G = LiteralToPrimitive<any> // any
 */
export type LiteralToPrimitive<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends bigint
        ? bigint
        : T extends symbol
          ? symbol
          : T; // Outros tipos
