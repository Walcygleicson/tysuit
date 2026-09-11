/**
 * Representa qualquer string que contenha os separadores de caso como `_`, `.` ou `-`.
 * 
 * ---
 * @private
 * @category *`_internal`*
 * */
export type _CaseSep =
  | `${string}_${string}`
  | `${string}.${string}`
  | `${string}-${string}`
