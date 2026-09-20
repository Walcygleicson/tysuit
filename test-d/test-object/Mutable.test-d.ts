import { expectAssignable, expectError,  } from "tsd"
import type { Mutable } from "../../src"

// expectAssignable<Mutable<>>()

type T = { a: any, readonly b?: number, readonly c: number }

//#region 🧪  Deve dar erro ao tentar atribuir à propriedade:
const imutable: T = {
    a: "any", // unico mutável
    b: 0,
    c: 0
}
expectError(() => imutable.b = 1)
expectError(() => imutable.c = 1)

//#region 🧪 Deve tornar todas as propriedades mutáveis:
const obj: Mutable<T> = {
    a: "any",
    b: 0,
    c: 2
}

obj.b = 33 // Mutável
obj.c = 44 // Mutável

type Expected = { a: any, b?: number, c: number };
expectAssignable<Mutable<T>>(obj satisfies Expected)


//#region 🧪 Teste com arrays:
type Arr = readonly [number, string]
const arr: Mutable<Arr> = [1, "oi"]
arr[0] = 2 // Mutável
arr[1] = "foo" // Mutável

//🧪 any, never e null:
const any = undefined as any
const never = undefined as never
expectAssignable<Mutable<any>>(any)
expectAssignable<Mutable<never>>(never)
expectAssignable<Mutable<null>>(null)