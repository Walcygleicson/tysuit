import type { IsNever} from "../guard/is-never";
import type { LastMember, ExcludeStrict } from "./"

type _TupleOf<T, Acc extends unknown[] = []> =
  IsNever<T> extends true
    ? Acc
    : _TupleOf<
        ExcludeStrict<T, LastMember<T>>,
        [LastMember<T>, ...Acc]
      >;

/**
 * Converts the union **`T`** into a tuple containing all of its members.
 *
 * * Note: The order of members is not guaranteed; the resulting tuple is an arbitrary permutation of the members.
 * * {@link https://github.com/microsoft/TypeScript/issues/31283 | TypeScript #31283},
 * * {@link https://github.com/microsoft/TypeScript/issues/13298 | TypeScript #13298}
 *
 * ---
 * @template T The union of types.
 * @category *`union > array`*
 *
 * @example
 * import type { UnionToTuple } from "tysuit"
 *
 * type A = UnionToTuple<0 | 1 | 2 | 3> // [0, 1, 2, 3] (order not guaranteed depending on the TS version)
 *
 * // Single member:
 * type B = UnionToTuple<number> // [number]
 * type C = UnionToTuple<never> // []
 *
 */
type UnionToTuple<T> = _TupleOf<T>