import { expectAssignable, expectNotAssignable, expectType } from "tsd"
import type { OmitSymbolKeys } from "../../src"

const SYM = Symbol()
type T = {a: number, b: number, [SYM]: boolean}

expectAssignable<OmitSymbolKeys<T>>({ a: 1, b: 1 });
expectNotAssignable<OmitSymbolKeys<T>>({ [SYM]: true })

const any = undefined as any
const never = undefined as never

expectType<OmitSymbolKeys<any>>(any)
expectType<OmitSymbolKeys<never>>(never)


