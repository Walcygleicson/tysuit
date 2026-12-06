/**
 * @internal Percorre o template literal aberto (ex: ``` `ABC${string}` ```) caractere a caractere e retorna `false` ao achar um
 * caractere minúsculo - significa que nenhum membro do tipo seria `uppercase` - e `boolean` se não achar nenhum.
 * 
 * Serve para validar casos como ``` `ABc${string}` ``` onde a existência de um único caractere minúsculo já deve retornar `false` imediatamente. Sem o helper, este caso retornaria `boolean` em `IsUppercase<S>`.
 * 
 * Casos onde todos os caracteres são maiúsculos como ``` `ABC${string}` ``` continuam retornando `boolean`.
 */
type _Upper<S extends string> = S extends `${infer C}${infer R}`
  ? Uppercase<C> extends C
    ? _Upper<R>
    : {} extends Record<C, 1> ? _Upper<R> : false
  : boolean;

/**
 * Returns `true` when **`S`** is entirely written in `uppercase`, otherwise false.
 *
 * ---
 * @template S The string to validate.
 * @category `string > guard`
 *
 * @example
 * import type { IsUppercase } from "tysuit"
 *
 * // 1️⃣ Literal:
 * type A1 = IsUppercase<"HELLO"> // => true
 * type A2 = IsUppercase<"HELLO123"> // => true
 * type A3 = IsUppercase<"hELLO"> // => false
 * type A4 = IsUppercase<"123"> // => false
 *
 * // 2️⃣ Generic 'string':
 * type B = IsUppercase<string> // => boolean
 *
 * // 3️⃣ Interpolation:
 * type C1 = IsUppercase<`HELLO ${string}`> // => boolean
 * type C2 = IsUppercase<`HELLO ${number}`> // => boolean
 * type C3 = IsUppercase<`HELLO ${undefined}`> // => false (TS expands to "HELLO undefined")
 *
 * // 4️⃣ Interpolation - Caveat:
 * type D1 = IsUppercase<`HELLO ${Uppercase<string>}`> // => boolean
 *
 * // It is natural to expect 'true' instead of 'boolean' (which would be more correct), since 'Uppercase' guarantees that any alphabetic character after "HELLO " is uppercase, but there is a specific case that goes unnoticed and is responsible for the unexpected 'boolean' result, see:
 *
 * type Upper = `HELLO ${Uppercase<string>}`
 *
 * const a: Upper = `HELLO ${"world"}` // Should error.
 * const b: Upper = `HELLO ${"world" as any}` // Passes, but at runtime it may be "HELLO world", so it is not safe to claim a 'true' literal for a type like 'Upper'.
 *
 * // 5️⃣ Union:
 * type E1 = IsUppercase<"A" | "B"> // => true
 * type E2 = IsUppercase<"a" | "B"> // => boolean
 *
 * // 6️⃣ 'any' and 'never' case:
 * type F1 = IsUppercase<any> // => boolean
 * type F2 = IsUppercase<never> // => never
 */
export type IsUppercase<S extends string> = S extends unknown 
  ? {} extends Record<S, 1> // Testa se S é um literal inteiro (templates como `AB${string}` caem aqui)
    ? string extends S ? boolean : _Upper<S> // Se for um genérico como 'string' => boolean, caso contrário é um template, então cai na recursão caractere a caractere.
    : Lowercase<S> extends Uppercase<S> // Testa se o literal é apenas dígitos ou simbolos.
      ? false
      : S extends Uppercase<S> ? true : false // Literais com caracteres alfabéticos.
  : never;
