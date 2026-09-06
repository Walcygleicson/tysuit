import type { IsAny } from "../guard"

/** @private Retira o sinal negativo de um number. */
type _AbsNumber<N extends number | bigint> = `${N}` extends `-${infer P extends number}` ? P : N
/** @private Retita o sinal negativo de um bigint */
type _AbsBigInt<N extends bigint> = `${N}` extends `-${infer P extends bigint}` ? P : N


/**
 * Gets the absolute value of a number or bigint.
 * 
 * ---
 * @template N The number to calculate.
 * @category *`number`*
 * 
 * @example
 * import type { Absolute } from "tynest"
 * 
 * type A = Absolute<-5> // 5
 * type B = Absolute<10> // 10
 * type C = Absolute<-1.5> // 1.5
 * 
 * type D = Absolute<-95n> // 95n
 * type E = Absolute<9n> // 9n
 * 
 * //⚠️ Warning:
 * type F = Absolute<number> // number
 * type G = Absolute<bigint> // bigint
 */
export type Absolute<N extends number | bigint> = IsAny<N> extends true? never : N extends bigint ? _AbsBigInt<N> : _AbsNumber<N>
