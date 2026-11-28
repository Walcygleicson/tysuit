import type { Infinity, PositiveInfinity } from "../.todo/refactor/infinity";

/** @internal Retira o sinal negativo de um number. */
type _AbsNumber<N extends number | bigint> = `${N}` extends `-${infer P extends number}` ? P : N extends Infinity? PositiveInfinity : N
/** @internal Retira o sinal negativo de um bigint */
type _AbsBigInt<N extends bigint> = `${N}` extends `-${infer P extends bigint}` ? P : N

/**
 * Gets the absolute value of a `number` or `bigint`.
 * 
 * ---
 * @template N The number to calculate.
 * @category `number`
 * 
 * @example
 * import type { Absolute } from "tysuit"
 * 
 * // 1️⃣ Number:
 * type A1 = Absolute<-123> //=> 123
 * type A2 = Absolute<-1.5> //=> 1.5
 * type A3 = Absolute<123> //=> 123
 * type A5 = Absolute<-1 | -1.5> //=> 1 | 1.5
 * type A4 = Absolute<number> //=> number
 * 
 * // 2️⃣ Bigint:
 * type B1 = Absolute<-123n> //=> 123n
 * type B2 = Absolute<123n> //=> 123n
 * type B3 = Absolute<-123n | -9n> //=> 123n | 9n
 * type B4 = Absolute<bigint> //=> bigint
 * 
 * 
 * // 3️⃣ Infinity case:
 * type C1 = Absolute<-1e+999> //=> Infinity
 * type C2 = Absolute<1e+999> //=> Infinity
 * 
 * // 4️⃣ 'any' & 'never' case:
 * type D1 = Absolute<any> //=> any
 * type D2 = Absolute<never> //=> never
 */
export type Absolute<N extends number | bigint> = N extends bigint ? _AbsBigInt<N> : _AbsNumber<N>
