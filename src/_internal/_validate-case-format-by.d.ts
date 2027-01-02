import type { Whitespace } from "../whitespace";
import type { _CaseSep } from "./_case-sep";

/**
 * @internal Valida o formato de uma string de acordo com seu separador e sua capitalização.
 *
 * ---
 * @template S A string para análise.
 * @template Sep O separador do formato.
 * @template Cap A capitalização esperada.
 */
export type _ValidateCaseFormatBy<S extends string, Sep extends _CaseSep, Cap extends "lower" | "SCREAMING" = "lower"> = S extends unknown
  // Strings não literais possuem formato indeterminado.
  ? {} extends Record<S, never>
    ? boolean
    // Rejeita strings vazias e padrões malformados.
    : S extends "" | _MalformedStringBy<Sep>
      ? false
      // Valida a capitalização.
      : S extends (Cap extends "SCREAMING"? Uppercase<S> : Lowercase<S>)? true : false
  : never;


/** @internal Representa uma string que contém determinado separador. */
type _StringWithSep<S extends string> = `${string}${S}${string}`;

/**
 * @internal Representa os padrões inválidos de escrita considerando o separador fornecido.
 */
type _MalformedStringBy<S extends _CaseSep> =
  | _StringWithSep<
      | `${S}${S}` // Separadores consecutivos.
      | Whitespace // Qualquer caractere de espaçamento.
      | Exclude<_CaseSep, S> // Outros separadores.
    >
  | `${S}${string}` // Separador no início.
  | `${string}${S}`; // Separador no final.