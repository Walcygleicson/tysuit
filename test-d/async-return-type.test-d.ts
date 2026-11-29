import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { AsyncReturnType } from '../index'

type F<T> = () => PromiseLike<T>;

//#region 🧪 Padrão:
expectType<string>(T as AsyncReturnType<F<string>>)
expectType<void>(T as AsyncReturnType<F<void>>)
expectType<never>(T as AsyncReturnType<F<never>>)
expectType<()=> string>(T as AsyncReturnType<F<()=> string>>)

// #region 🧪 União de funções:
expectType<string | number>(T as AsyncReturnType<F<string> | F<number>>)

// #region 🧪 União de retorno:
expectType<{ a: string } | { b: number }>(T as AsyncReturnType<F<{ a: string } | { b: number }>>)

//#region 🧪 Caso de função comum que retorna 'any' e 'never':
expectType<any>(T as AsyncReturnType<() => any>)
expectType<never>(T as AsyncReturnType<() => never>)

// #region 🧪 Caso de 'any':
expectType<any>(T as AsyncReturnType<any>)

// #region 🧪 Caso de 'never':
expectType<never>(T as AsyncReturnType<never>)

// #region 🧪 Teste de erros:
//@ts-expect-error
type _1 = AsyncReturnType<unknown>
//@ts-expect-error
type _2 = AsyncReturnType<() => string>
