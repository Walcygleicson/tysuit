
/**
 * Union of valid types in JSON.
 * 
 * ---
 * @category *`(union)`*
 */
export type JSONValue =
  | string
  | number
  | boolean
  | null
  | readonly JSONValue[]
  | { readonly [key: string]: JSONValue }
