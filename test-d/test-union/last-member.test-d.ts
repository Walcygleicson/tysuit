import {expectType} from 'tsd'
import type { LastMember } from "../../src"

const number = 0 as number
const any = undefined as any
const unknown = undefined as unknown
const never = undefined as never

expectType<LastMember<0 | 1 | 2 | 3 | 4>>(4)
expectType<LastMember<"a" | "b">>("b")
expectType<LastMember<number | string>>(number)
expectType<LastMember<0 | 1 | never>>(1) // Colapsa para 0 | 1

//#region 🧪 União de um membro:
expectType<LastMember<number>>(number)
expectType<LastMember<1>>(1)

//#region 🧪 Caso de boolean:
expectType<LastMember<boolean>>(true)

//#region 🧪 Casos de any, never e unknown:
expectType<LastMember<any>>(any)
expectType<LastMember<unknown>>(unknown)
expectType<LastMember<never>>(never)