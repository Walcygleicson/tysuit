import type { Includes } from '../guard/includes';
/** @private Lista de tipos que devem cair no ramo false **`F`** por natureza. */
type _FalseBranch = [any, never, false, boolean];

/**
 * Returns a type based on the condition **`C`**. If true it returns type **`T`**, if false it returns type **`F`**.
 *
 * ---
 * @template C Must be a literal `true` or `false`.
 * @template T The type to return if **`C`** is true.
 * @template F The type to return if **`C`** is false.
 * @category *`logic`*
 *
 * @example
 * import type { If } from "tysuit"
 *
 * // Example of a type representing a lamp with a switch.
 * type Lights<On extends boolean> = If<On, "Lights on!", "Lights off!">
 *
 * type A = Lights<true> // "Lights on!"
 * type B = Lights<false> // "Lights off!"
 *
 * // ⚠️ Types such as any, never, and the generic boolean fall into the false (F) branch.
 * type C = Lights<any> // "Lights off!"
 * type D = Lights<never> // "Lights off!"
 * type E = Lights<boolean> // "Lights off!"
 */
export type If<C extends boolean, T, F> = Includes<_FalseBranch, C> extends false ? T : F;
