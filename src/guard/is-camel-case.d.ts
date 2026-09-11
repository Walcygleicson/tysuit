import { IsNever } from "./is-never";
import type { IsUppercase } from "./is-uppercase";

/**
 * Verifica se a string contém algum separador de case (`_`, `.` ou `-`).
 * @private
 * */
type HasCaseSep<S extends string> = S extends
  | `${string}_${string}`
  | `${string}.${string}`
  | `${string}-${string}`
  ? true
  : false;


/**
 * Tests whether a string **`S`** is in `camelCase` format and returns a boolean literal.
 * 
 * ---
 * @template S The string to analyze.
 * @category *`guard > string`*
 * 
 * @example
 * import type { IsCamelCase } from "tysuit"
 * 
 * type A = IsCamelCase<"helloWorld"> // true
 * type B = IsCamelCase<"hello-world"> // false (kebab-case)
 * type C = IsCamelCase<"HelloWorld">  // false (PascalCase)
 * type D = IsCamelCase<"hello_world"> // false (snake_case)
 * type E = IsCamelCase<"hello.world"> // false (dot.case)
 * 
 * // ⚠️ The type cannot determine whether " " or "1" is written in camelCase, so it infers true.
 * type F = IsCamelCase<" "> // true
 * type G = IsCamelCase<"1"> // true 
 */
export type IsCamelCase<S extends string> = IsNever<S> extends true? false : S extends `${infer F}${string}`
  ? IsUppercase<F> extends false
    ? HasCaseSep<S> extends true
      ? false
      : true
    : false
  : false;
