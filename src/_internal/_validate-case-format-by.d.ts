import type { IfAnyOrNever } from "../logic"

/**@private 🔒 internal-helper */
type _StringWithSep<S extends string> = `${string}${S}${string}`

/**
 * @private 🔒 internal-helper
 * 
 * ---
 * União de separadores de `case-type`.
 */
type _Sep =
  | '_' // snake_case
  | '-' // kebab-case
  | '.'; // dot.case

/**
 * @private 🔒 internal-helper
 * 
 * ---
 * Representa todas as formas inválidas de escrita de `case type` comparadas ao separador fornecido.
 * * A união cobre apenas o uso incorreto de separadores dado o separador correto para comparação.
 * * A união não cobre `camelCase` e `PascalCase`, nem lida com diferenciação entre letras maiúsculas e minúsculas.
 * 
 * ---
 * @template S Um separador para comparação.
 * @example
 * 
 * // Representa formas incorretas de se escrever uma string no formato kebab-case (separador "-"):
 * type A = _MolformedStringBy<"-"> // "string--string" | "string string" | "string_string" | "-string" | ...
 */
type _MalformedStringBy<S extends _Sep> =
  _StringWithSep<
    // A string não pode ter como separador:
    `${S}${S}` // Dois separadores S em seguida.
    | " " // Espaço
    | Exclude<_Sep, S> // Outros separadores que não seja S.
    >
  | `${S}${string}` // Conter o separador S no início.
  | `${string}${S}`; // Conter o separador S no final.

/**
 * @private 🔒 internal-helper
 * 
 * ---
 * Testa se uma string está escrita corretamente em um dos formatos correspondente ao seu separador e retorna um literal booleano.
 * 
 * ---
 * @template S A string para análise.
 * @template Sep O separador de `case`.
 * @template Format "SCREAMING" valida caso onde a string deve estar inteiramente em maiúscula. "lower" (padrão) para caso onde a string deve estar inteiramente em minúscula.
 * 
 * @example
 * // Testa se o uso do separador "-" (kebab-case) está correto:
 * type A = _ValidateCaseFormatBy<"hello-world", "-"> // true
 * type B = _ValidateCaseFormatBy<"hello - world", "-"> // false
 */
export type _ValidateCaseFormatBy<S extends string, Sep extends _Sep, Format extends "lower" | "SCREAMING" = "lower"> = IfAnyOrNever<S, false,
  S extends (Format extends "SCREAMING"? Uppercase<_StringWithSep<Sep>> : Lowercase<_StringWithSep<Sep>>) 
  ? S extends _MalformedStringBy<Sep> ? false : true
  : false
>