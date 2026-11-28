/**
 * Represents a primitive type.
 *
 * ---
 * @category `union > pattern`
 */
export type Primitive =
  | string
  | number
  | boolean
  | bigint
  | symbol
  | null
  | undefined;

/**
 * Represents the nullish type (`null` and `undefined`).
 *
 * ---
 * @category `union > pattern`
 */
export type Nullish = null | undefined;

/**
 * Represents the `falsy` type in boolean contexts.
 *
 * ---
 * @category `union > pattern`
 */
export type Falsy = false | 0 | '' | null | undefined | 0n;
