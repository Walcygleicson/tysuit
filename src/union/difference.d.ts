/** @internal Filtra os membros de **`A`**, mantendo apenas aqueles que **não são comparáveis** a **`B`** — isto é, que **nem são subtipo nem supertipo** de `B`. Membros que se relacionam com `B` em qualquer das duas direções (por atribuibilidade) são descartados. */
type _Exclusive<A, B> = A extends unknown
  ? A extends B
    ? never
    : [B extends A ? 1 : never] extends [never] ? A : never
  : never;

/**
 * Returns the union of the uncommon members between **`A`** and **`B`** — that is, the symmetric difference, where a member is considered common if it is assignable to a member of the other side in both directions.
 *
 * ---
 * @template A The first union.
 * @template B The second union.
 *
 * @example
 * import type { Difference } from "tysuit"
 *
 * // 1️⃣ Common case:
 * type A = Difference<"foo" | "bar" | 0, "foo" | 0 | 1> // "bar" | 1
 * type B = Difference<"foo" | 1, string | 2> // 1 | 2 (comparison is by assignability in both directions, so "foo" and 'string' are considered common)
 *
 * // 2️⃣ All members common on both sides:
 * type C = Difference<"foo" | 1, "foo" | 1> // never
 * type D = Difference<"foo" | 1, string | number> // never
 *
 * // 3️⃣ All members different on both sides:
 * type E = Difference<"foo" | 1, "bar" | 2> // "foo" | "bar" | 1 | 2
 *
 * // 4️⃣ 'any' and 'never' case:
 * type F = Difference<string | number | boolean, any> // never
 * type G = Difference<any, any> // never
 * type I = Difference<string | number, never> // string | number
 * type J = Difference<any, never> // any
 *
 * // 5️⃣ 'unknown' case:
 * type K = Difference<string | number, unknown> // never
 * type L = Difference<unknown, unknown> // never
 */
export type Difference<A, B> = _Exclusive<A, B> | _Exclusive<B, A>;