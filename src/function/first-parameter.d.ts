import { IsAny } from '../guard';
import type { AnyFunction } from '../pattern/any-function';

/**
 * Extracts the type of a function's first parameter. If the function has no parameters, the return is `never`.
 *
 * ---
 * @template F The target function.
 * @category *`function`*
 * 
 * @example
 * import type { FirstParameter } from "tysuit"
 * 
 * type A = FirstParameter<(a: number, b: string, c: boolean) => any> // number
 * type B = FirstParameter<() => any> // never
 */
export type FirstParameter<F extends AnyFunction> = IsAny<F> extends true? never :
  Parameters<F> extends []
    ? never
    : Parameters<F> extends [(infer First)?, ...any[]]
      ? First
      : never;
