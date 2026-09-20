import { expectType } from "tsd"
import type { ArrayHead } from "../../src"

const unknown = undefined as unknown
const string = "" as string
const never = undefined as never
const any = undefined as any

expectType<ArrayHead<[string, number, boolean]>>(string) //@example
expectType<ArrayHead<[any?, number?]>>(any) // @example
expectType<ArrayHead<[string?, number?]>>(string)
expectType<ArrayHead<[2, ...any[]]>>(2)
expectType<ArrayHead<[]>>(unknown)
expectType<ArrayHead<[...unknown[]]>>(unknown)
expectType<ArrayHead<[never, 3, 5]>>(never)
expectType<ArrayHead<["hello"?]>>("hello")

expectType<ArrayHead<(number | boolean)[]>>(1 as (number | boolean)) // ⚠️ O TS não conhece a posição dos elementos nesse caso de tipo. Impossível obter o primeiro.