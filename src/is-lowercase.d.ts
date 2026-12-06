/**
 * @internal Percorre o template literal aberto (ex: ``` `abc ${string}` ```) caractere a caractere e retorna `false` ao achar um
 * caractere maiúsculo - significa que nenhum membro do tipo seria `lowercase` - e `boolean` se não achar nenhum.
 * 
 * Serve para validar casos como ``` `Abc ${string}` ``` onde a existência de um único caractere maiúsculo já deve retornar `false` imediatamente. Sem o helper, este caso reatornaria `boolean` em `IsLowercase<S>`.
 * 
 * Casos onde todos os caracteres são minúsculos como ``` `abc ${string}` ``` continuam retornando `boolean`.
 */
type _Lower<S extends string> = S extends `${infer C}${infer R}`
  ? Lowercase<C> extends C
    ? _Lower<R>
    : {} extends Record<C, 1> ? _Lower<R> : false
  : boolean;

/**
 * Returns `true` when **`S`** is entirely written in `lowercase`, otherwise false.
 *
 * ---
 * @template S The string to validate.
 * @category `string > guard`
 *
 * @example
 * import type { IsLowercase } from "tysuit"
 *
 * // 1️⃣ Literal:
 * type A1 = IsLowercase<"hello"> // => true
 * type A2 = IsLowercase<"hello123"> // => true
 * type A3 = IsLowercase<"Hello"> // => false
 * type A4 = IsLowercase<"123"> // => false
 *
 * // 2️⃣ Generic 'string':
 * type B = IsLowercase<string> // => boolean
 *
 * // 3️⃣ Interpolation:
 * type C1 = IsLowercase<`hello ${string}`> // => boolean
 * type C2 = IsLowercase<`hello ${number}`> // => boolean
 * type C3 = IsLowercase<`hello ${undefined}`> // => true (TS expands to "hello undefined")
 *
 * // 4️⃣ Interpolation - Caveat:
 * type D1 = IsLowercase<`hello ${Lowercase<string>}`> // => boolean
 *
 * // It is natural to expect 'true' instead of 'boolean' (which would be more correct), since 'Lowercase' guarantees that any alphabetic character after "hello " is lowercase, but there is a specific case that goes unnoticed and is responsible for the unexpected 'boolean' result, see:
 *
 * type Lower = `hello ${Lowercase<string>}`
 *
 * const a: Lower = `hello ${"WORLD"}` // Should error.
 * const b: Lower = `hello ${"WORLD" as any}` // Passes, but at runtime it may be "hello WORLD", so it is not safe to claim a 'true' literal for a type like 'Lower'.
 *
 * // 5️⃣ Union:
 * type E1 = IsLowercase<"a" | "b"> // => true
 * type E2 = IsLowercase<"a" | "B"> // => boolean
 *
 * // 6️⃣ 'any' and 'never' case:
 * type F1 = IsLowercase<any> // => boolean
 * type F2 = IsLowercase<never> // => never
 */
export type IsLowercase<S extends string> = S extends unknown 
  ? {} extends Record<S, 1> // Testa se S é um literal inteiro (templates como `abc${string}` caem aqui)
    ? string extends S ? boolean : _Lower<S> // Se for um genérico como 'string' => boolean, caso contrário é um template, então cai na recursão caractere a caractere.
    : Lowercase<S> extends Uppercase<S> // Testa se o literal é apenas dígitos ou simbolos.
      ? false
      : S extends Lowercase<S> ? true : false // Literais com caracteres alfabéticos.
  : never;
