import { expectAssignable, expectError, expectType } from "tsd"
import type { OmitOptional } from "../../src"

// expectAssignable<OmitOptional<>>()

type T = {
    req1: boolean,
    readonly req2: any,

    opt1?: [],
    readonly opt2?: boolean,
    opt3?: never
}

//#region 🧪 Omite as propriedades opcionais:
expectAssignable<OmitOptional<T>>({ req1: true, req2: 1 })
expectAssignable<OmitOptional<[number, string?]>>([1, ""])
expectAssignable<OmitOptional<{a?: any, b: number | undefined}>>({b: 1}) // Distingue propriedade que recebem undefined que propriedade opcional de verdade.

//#region 🧪 Espera um erro:
expectError<OmitOptional<T>>({ opt1: [], opt2: true, req1: true })

//#region 🧪 any, never e null:
const never = undefined as never
const any = undefined as any
expectType<OmitOptional<never>>(never)
expectType<OmitOptional<any>>(any)
expectType<OmitOptional<null>>(null)
