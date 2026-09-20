import { expectError, expectType } from "tsd"
import type { OptionalKeysOf } from "../../src"

// expectType<OptionalKeysOf<T>>("" as K)
// expectError<OptionalKeysOf<T>>()

const RS = Symbol()
const OS = Symbol()

type T = {
    r1: string,
    readonly r2: string,
    r3: string | undefined
    r4: any
    [RS]: 1

    name?: string
    readonly email?: string
    age?: number | undefined
    [OS]?: 2
    id?: any
}

type K = "name" | "email" | "age" | "id"

expectType<OptionalKeysOf<T>>("age" as K)
expectType<OptionalKeysOf<T>>("email" as K)
expectType<OptionalKeysOf<T>>('id' as K)
expectType<OptionalKeysOf<T>>('name' as K)

//#region 🧪 Espera erro:
expectError<OptionalKeysOf<T>>("r1")
expectError<OptionalKeysOf<T>>("r2")
expectError<OptionalKeysOf<T>>("r3")
expectError<OptionalKeysOf<T>>("r4")

//#region 🧪 any e never:
const string = "" as string
const never = undefined as never
expectType<OptionalKeysOf<any>>(string)
expectType<OptionalKeysOf<never>>(never)


