import type { IsOptionalKey } from "../guard";
/**
 * Literais de exgência de propriedade.
 * 
 * ---
 * @private
 * @category *`_internal`*
 */
type _Requirement = "optional" | "required"
/**
 * Resolve os literais de exigência de propriedade para um literal booleano onde "optional" = true e "required" = false.
 * 
 * ---
 * @template R O literal que define a exigência de propriedade.
 * @private
 * @category *`_internal`*
 */
type _IsOptional<R extends _Requirement> = R extends "optional" ? true : R extends "required" ? false : never

/**
 * Filtra e retorna um novo objeto com as propriedades de **`T`** conforme a exigência.
 * 
 * ---
 * @template R "optional" ou "required".
 * @template T O tipo alvo.
 * @private
 * @category *`_internal`*
 */
//export type _FilterOnlyKey<R extends _Requirement, T> = { [K in keyof T as IsOptionalKey<T, K> extends _IsOptional<R> ? K : never]: T[K] }