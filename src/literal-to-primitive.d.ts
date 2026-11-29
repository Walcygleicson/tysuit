/**
 * Returns the primitive of a literal **`T`**; otherwise, returns it unchanged.
 *
 * ---
 * @template T The target literal.
 * @category `universal`
 *
 * @example
 * import type { LiteralToPrimitive } from "tysuit"
 *
 * // 1️⃣ Literals:
 * type A1 = LiteralToPrimitive<"hello"> // => string
 * type A2 = LiteralToPrimitive<123> // => number
 * type A3 = LiteralToPrimitive<true> // => boolean
 * type A4 = LiteralToPrimitive<123 | "hello"> // => number | string
 *
 * // 2️⃣ Non-literals:
 * type B1 = LiteralToPrimitive<{a: number}> // => {a: number}
 * type B2 = LiteralToPrimitive<null> // => null
 * type B3 = LiteralToPrimitive<any> // => any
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
