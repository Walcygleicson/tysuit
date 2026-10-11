import type { IsAny } from "../guard"

/**@private - implementação */
type _Neg<N extends number> = number extends N
  ? number
  : N extends N // ← força distribuição
    ? `${N}` extends `-${string}` | '0'
      ? N
      : `-${N}` extends `${infer M extends number}`
        ? M
        : never
    : never;

/**
 * Returns a positive numeric literal converted to negative. If **`N`** is already negative, returns the type unchanged.
 *
 * * Note: returns `0` for `0/-0`, since it is impossible to convert zero to negative.
 *
 * ---
 * @template N The target numeric literal.
 * @category *`number`*
 *
 * @example
 * import type { ToNegative } from "tysuit"
 *
 * type A = ToNegative<1> // -1
 * type B = ToNegative<-1> // -1 (unchanged)
 * type C = ToNegative<1 | 2> // -1 | -2
 *
 * // ⚠️ `0` case:
 * type D = ToNegative<-0> // 0
 *
 * // Non-literals:
 * type E = ToNegative<number> // number
 * type F = ToNegative<any> // never
 */
export type ToNegative<N extends number> = IsAny<N> extends true? never : _Neg<N>