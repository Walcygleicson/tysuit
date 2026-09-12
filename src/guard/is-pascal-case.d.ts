import type { _CaseSep } from "../_internal/_case-sep";
import type { IsUppercase } from "./is-uppercase";
import type { IsNever } from "./is-never";

/**
 * Tests whether a string **`S`** is in `PascalCase` format and returns a boolean literal.
 * 
 * ---
 * @template S The string to validate.
 * @category *`guard > string`*
 * 
 * @example
 * import type { IsPascalCase } from "tysuit"
 * 
 * type A = IsPascalCase<"HelloWorld"> // true
 * type B = IsPascalCase<"helloWorld"> // false (camelCase)
 * type C = IsPascalCase<"hello-world"> // false (kebab-case)
 * type D = IsPascalCase<"hello_world"> // false (snake_case)
 * type E = IsPascalCase<"hello.world"> // false (dot.case)
 */
export type IsPascalCase<S extends string> =
  IsNever<S> extends true
    ? false
    : S extends `${infer F}${string}`
      ? IsUppercase<F> extends true
        ? S extends _CaseSep
          ? false
          : IsUppercase<S> extends true
            ? false
            : true
        : false
      : false;
