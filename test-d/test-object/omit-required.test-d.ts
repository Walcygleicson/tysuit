import { expectAssignable, expectError } from "tsd"
import type { OmitRequired } from "../../src"

// expectAssignable<OmitRequired<>>()
const RS = Symbol()
const OS = Symbol()

type T = {
    r1: number
    r2: number | undefined
    readonly r3: any
    [RS]: 1

    o1?: number
    o2?: number | undefined
    readonly o3?: number
    [OS]?: 2
}

expectAssignable<OmitRequired<T>>({ o1: undefined, o2: undefined, o3: undefined, [OS]: 2 })

expectError<OmitRequired<T>>({r2: undefined, [RS]: 1})