import { expectAssignable, expectNotAssignable } from "tsd"
import type { DeepPartial } from "../../src"

// expectAssignable<DeepPartial<>>()

type T = {
    a: boolean,
    b?: [{ x: number, z: number }],
    c: {
        ac: { aac: number }
        bc: {abc: number}
    }
    e: number | undefined
    f: any
}

//🧪 Atribuível:
expectAssignable<DeepPartial<T>>({})
expectAssignable<DeepPartial<T>>({a: undefined, b: [], c: {ac: undefined}, e: undefined})

//🧪 Não atribuível:
expectNotAssignable<T>({})
expectNotAssignable<T>({ a: undefined, b: [], c: { ac: undefined }, e: undefined });

//🧪 any, never e null:
const any = undefined as any
const never = undefined as never
expectAssignable<DeepPartial<any>>(any)
expectAssignable<DeepPartial<never>>(never)
expectAssignable<DeepPartial<null>>(null)

