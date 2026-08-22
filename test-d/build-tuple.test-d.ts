import { expectAssignable, expectError} from "tsd"
import type { BuildTuple } from "../src"

// expectAssignable<BuildTuple<>>()

const string = "" as string
const number = 0 as number

expectAssignable<BuildTuple<number, string>>([]) // ⚠️ Caso de uso do tipo "number" no lugar de um literal numérico.

expectAssignable<BuildTuple<3, string>>([string, string, string])
expectAssignable<BuildTuple<2, { a: number }>>([{ a: 1 }, { a: 1 }])
expectAssignable<BuildTuple<0, string>>([])
expectAssignable<BuildTuple<2, BuildTuple<3, number>>>([[number, number, number], [number, number, number]])

expectAssignable<BuildTuple<2, (string | number)>>([string, number])
expectAssignable<BuildTuple<2, (string | number)>>([number, string])

// ❌ Testar erros
expectError<BuildTuple<2, string>>([string])