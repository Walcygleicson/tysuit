import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { IsExactMember } from '../index'

//#region 🧪 Padrão:
expectType<true>(T as IsExactMember<0 | 1 | 2, 2>)
expectType<false>(T as IsExactMember<0 | 1 | 2, number>)

//#region 🧪 União contra união:
expectType<boolean>(T as IsExactMember<0 | string, 1 | string>) // O membro 'string' está presente em ambas as uniões, mas '0' e '1' não.
expectType<boolean>(T as IsExactMember<0 | "foo", 0 | string>)
expectType<false>(T as IsExactMember<0 | "foo", number | string>)
expectType<true>(T as IsExactMember<0 | "foo", 0 | "foo">)

//#region 🧪 União de membro único:
expectType<boolean>(T as IsExactMember<string, string | number>) // o membro 'string' da união U está na união T, mas o membro 'number' não.

//#region 🧪 Caso de 'boolean':
expectType<true>(T as IsExactMember<boolean, true>)
expectType<true>(T as IsExactMember<boolean, false>) // 'boolean' é a união de 'true' e 'false'.
expectType<boolean>(T as IsExactMember<true, boolean>)
expectType<boolean>(T as IsExactMember<false, boolean>)

//#region 🧪 Caso de 'any':
expectType<false>(T as IsExactMember<string | number, any>)
expectType<false>(T as IsExactMember<any, string | number>)
expectType<true>(T as IsExactMember<any, any>)

//#region 🧪 Caso de 'never':
expectType<false>(T as IsExactMember<string | number, never>)
expectType<false>(T as IsExactMember<never, never>) // 'never' é uma união vazia, logo nenhum membro de uma união vazia estará em outra

//#region 🧪 Caso de 'unknown':
expectType<false>(T as IsExactMember<string | number, unknown>)
expectType<true>(T as IsExactMember<unknown, unknown>)
expectType<false>(T as IsExactMember<unknown, string | number>)
