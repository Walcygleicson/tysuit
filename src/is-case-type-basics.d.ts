import type { _ValidateCaseFormatBy} from "./_internal/_validate-case-format-by";

/**
 * Returns `true` when **`S`** is a string in `"kebab-case"` format, otherwise `false`.
 * 
 * ---
 * @template S The string to analyze.
 * @category `string > guard`
 * 
 * @example
 * import type { IsKebabCase } from "tysuit"
 * 
 * // 1️⃣ Valid format:
 * type A1 = IsKebabCase<"hello-world"> // => true
 * type A2 = IsKebabCase<"hello-my-world"> // => true
 * type A3 = IsKebabCase<"hello-123?"> // => true
 * type A4 = IsKebabCase<"helloworld"> // => true
 * 
 * // 2️⃣ Invalid format:
 * type B1 = IsKebabCase<"Hello-World"> // => false (uppercase letters)
 * type B2 = IsKebabCase<"hello_world"> // => false
 * type B3 = IsKebabCase<"hello-"> // => false
 * type B4 = IsKebabCase<"- hello"> // => false
 * type B5 = IsKebabCase<"hello-world_foo"> // => false
 * 
 * // 3️⃣ Interpolation:
 * type C1 = IsKebabCase<`hello-${"day" | "world"}`> // => true
 * type C2 = IsKebabCase<`hello-${string}`> // => boolean
 * type C3 = IsKebabCase<`hello${"-" | "_"}world`> // => boolean (produces "hello-world" | "hello_world")
 * type C4 = IsKebabCase<`hello-${never}`> // => never
 * 
 * // 4️⃣ 'string', 'any' and 'never' case:
 * type D1 = IsKebabCase<string> // => boolean
 * type D2 = IsKebabCase<any> // => boolean
 * type D3 = IsKebabCase<never> // => never
 */
export type IsKebabCase<S extends string> = _ValidateCaseFormatBy<S, "-">

/**
 * Returns `true` when **`S`** is a string in `"snake_case"` format, otherwise `false`.
 * 
 * ---
 * @template S The string to analyze.
 * @category `string > guard`
 * 
 * @example
 * import type { IsSnakeCase } from "tysuit"
 * 
 * // 1️⃣ Valid format:
 * type A1 = IsSnakeCase<"hello_world"> // => true
 * type A2 = IsSnakeCase<"hello_my_world"> // => true
 * type A3 = IsSnakeCase<"hello_123?"> // => true
 * type A4 = IsSnakeCase<"helloworld"> // => true
 * 
 * // 2️⃣ Invalid format:
 * type B1 = IsSnakeCase<"Hello_World"> // => false (uppercase letters)
 * type B2 = IsSnakeCase<"hello-world"> // => false
 * type B3 = IsSnakeCase<"hello_"> // => false
 * type B4 = IsSnakeCase<"_ hello"> // => false
 * type B5 = IsSnakeCase<"hello_world-foo"> // => false
 * 
 * // 3️⃣ Interpolation:
 * type C1 = IsSnakeCase<`hello_${"day" | "world"}`> // => true
 * type C2 = IsSnakeCase<`hello_${string}`> // => boolean
 * type C3 = IsSnakeCase<`hello${"-" | "_"}world`> // => boolean (produces "hello-world" | "hello_world")
 * type C4 = IsSnakeCase<`hello_${never}`> // => never
 * 
 * // 4️⃣ 'string', 'any' and 'never' case:
 * type D1 = IsSnakeCase<string> // => boolean
 * type D2 = IsSnakeCase<any> // => boolean
 * type D3 = IsSnakeCase<never> // => never
 */
export type IsSnakeCase<S extends string> = _ValidateCaseFormatBy<S, "_">

/**
 * Returns `true` when **`S`** is a string in `"dot.case"` format, otherwise `false`.
 * 
 * ---
 * @template S The string to analyze.
 * @category `string > guard`
 * 
 * @example
 * import type { IsDotCase } from "tysuit"
 * 
 * // 1️⃣ Valid format:
 * type A1 = IsDotCase<"hello.world"> // => true
 * type A2 = IsDotCase<"hello.my.world"> // => true
 * type A3 = IsDotCase<"hello.123?"> // => true
 * type A4 = IsDotCase<"helloworld"> // => true
 * 
 * // 2️⃣ Invalid format:
 * type B1 = IsDotCase<"Hello.World"> // => false (uppercase letters)
 * type B2 = IsDotCase<"hello-world"> // => false
 * type B3 = IsDotCase<"hello."> // => false
 * type B4 = IsDotCase<". hello"> // => false
 * type B5 = IsDotCase<"hello.world-foo"> // => false
 * 
 * // 3️⃣ Interpolation:
 * type C1 = IsDotCase<`hello.${"day" | "world"}`> // => true
 * type C2 = IsDotCase<`hello.${string}`> // => boolean
 * type C3 = IsDotCase<`hello${"." | "_"}world`> // => boolean (produces "hello.world" | "hello_world")
 * type C4 = IsDotCase<`hello.${never}`> // => never
 * 
 * // 4️⃣ 'string', 'any' and 'never' case:
 * type D1 = IsDotCase<string> // => boolean
 * type D2 = IsDotCase<any> // => boolean
 * type D3 = IsDotCase<never> // => never
 */
export type IsDotCase<S extends string> = _ValidateCaseFormatBy<S, ".">

/**
 * Returns `true` when **`S`** is a string in `"SCREAMING_SNAKE_CASE"` format, otherwise `false`.
 * 
 * ---
 * @template S The string to analyze.
 * @category `string > guard`
 * 
 * @example
 * import type { IsScreamingSnakeCase } from "tysuit"
 * 
 * // 1️⃣ Valid format:
 * type A1 = IsScreamingSnakeCase<"HELLO_WORLD"> // => true
 * type A2 = IsScreamingSnakeCase<"HELLO_MY_WORLD"> // => true
 * type A3 = IsScreamingSnakeCase<"HELLO_123?"> // => true
 * type A4 = IsScreamingSnakeCase<"HELLOWORLD"> // => true
 * 
 * // 2️⃣ Invalid format:
 * type B1 = IsScreamingSnakeCase<"HELLO_World"> // => false (lowercase letters)
 * type B2 = IsScreamingSnakeCase<"HELLO-WORLD"> // => false
 * type B3 = IsScreamingSnakeCase<"HELLO_"> // => false
 * type B4 = IsScreamingSnakeCase<"_ HELLO"> // => false
 * type B5 = IsScreamingSnakeCase<"HELLO_WORLD-FOO"> // => false
 * 
 * // 3️⃣ Interpolation:
 * type C1 = IsScreamingSnakeCase<`HELLO_${"DAY" | "WORLD"}`> // => true
 * type C2 = IsScreamingSnakeCase<`HELLO_${string}`> // => boolean
 * type C3 = IsScreamingSnakeCase<`HELLO${"." | "_"}WORLD`> // => boolean (produces "HELLO.WORLD" | "HELLO_WORLD")
 * type C4 = IsScreamingSnakeCase<`HELLO_${never}`> // => never
 * 
 * // 4️⃣ 'string', 'any' and 'never' case:
 * type D1 = IsScreamingSnakeCase<string> // => boolean
 * type D2 = IsScreamingSnakeCase<any> // => boolean
 * type D3 = IsScreamingSnakeCase<never> // => never
 */
export type IsScreamingSnakeCase<S extends string> = _ValidateCaseFormatBy<S, "_", "SCREAMING">