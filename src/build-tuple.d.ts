/** @internal Mapa de dígitos cujo valor é um tupla de **`T`** elementos na quantidade correspondente à sua chave (truque para evitar recursão)*/
type _DigitMap<T> = {
    '0': [];
    '1': [T];
    '2': [T, T];
    '3': [T, T, T];
    '4': [T, T, T, T];
    '5': [T, T, T, T, T];
    '6': [T, T, T, T, T, T];
    '7': [T, T, T, T, T, T, T];
    '8': [T, T, T, T, T, T, T, T];
    '9': [T, T, T, T, T, T, T, T, T];
};

/** @internal Multiplica o comprimento de `A` por 10 (deslocamento decimal). */
type _Ten<A extends unknown[]> = [...A, ...A, ...A, ...A, ...A, ...A, ...A, ...A, ...A, ...A];

/** @internal Consome `S` dígito a dígito: `Acc = Acc * 10 + dígito`. Caractere não numérico => `never`. */
type _Build<S extends string, T, Acc extends unknown[] = []> = S extends `${infer D extends keyof _DigitMap<T>}${infer R}`
    ? _Build<R, T, [..._Ten<Acc>, ..._DigitMap<T>[D]]>
    : S extends '' ? Acc : never;

/**
 * Dynamically builds a tuple of length **`N`** whose elements are of type **`T`**.
 *
 * ---
 * @template N The length of the tuple.
 * @template T The element type.
 * @category `array`
 *
 * @example
 * import type { BuildTuple } from "tysuit"
 *
 * // 1️⃣ Fixed-length tuple:
 * type A1 = BuildTuple<3, string> // => [string, string, string]
 * type A2 = BuildTuple<2, { foo: any }> // => [{ foo: any }, { foo: any }]
 * type A3 = BuildTuple<1 | 2, string> // => [string] | [string, string]
 *
 * // 2️⃣ Generic length with 'number' and 'any':
 * type B1 = BuildTuple<number, string> // => string[]
 * type B2 = BuildTuple<any, string> // => string[]
 *
 * // 3️⃣ Invalid length:
 * type C1 = BuildTuple<-5, string> // => never
 * type C2 = BuildTuple<1.5, string> // => never
 * type C3 = BuildTuple<99999, string> // => never (tuple size limit exceeded)
 *
 * // 4️⃣ 'never' case:
 * type D = BuildTuple<never, string> // => never
 */
export type BuildTuple<N extends number, T> = number extends N
    ? T[]
    : N extends unknown
    ? `${N}` extends `${infer _}${infer _}${infer _}${infer _}${infer _}${infer _}` // Verifica se ${N} tem 5 ou mais chars (dígitos), se sim, retorna never (evita erro de profundidade)
      ? never
      : _Build<`${N}`, T>
    : never;