import type { LastMember } from './last-member';
import type { ExcludeExactly } from './exclude-exactly';

/**@internal */
type _TupleOf<U, Acc extends unknown[] = []> = [U] extends [never]
    ? Acc
    : _TupleOf<ExcludeExactly<U, LastMember<U>>, [LastMember<U>, ...Acc]>;

/**
 * Converts a union of types into a tuple.
 *
 * * ℹ️ The order of members is not guaranteed; the resulting tuple is an arbitrary permutation of the members:
 * * [🔗 TypeScript #31283](https://github.com/microsoft/TypeScript/issues/31283),
 * * [🔗 TypeScript #17944](https://github.com/microsoft/TypeScript/issues/17944),
 * * [🔗 TypeScript #13298](https://github.com/microsoft/TypeScript/issues/13298)
 *
 * ---
 * @template U The union of types.
 * @category `union > array`
 *
 * @example
 * import type { UnionToTuple } from "tysuit"
 *
 * // 1️⃣ Default:
 * type A = UnionToTuple<0 | 1 | 2 | 3> // => [0, 1, 2, 3] (order not guaranteed depending on the TS version)
 *
 * // 2️⃣ Single-member union:
 * type B = UnionToTuple<number> // => [number]
 * 
 * // 3️⃣ 'never' case:
 * type C = UnionToTuple<never> // => []
 */
export type UnionToTuple<U> = _TupleOf<U>;