import { expectAssignable, expectNotAssignable} from "tsd"
import type { BuildTuple } from "../../src"

// expectAssignable<BuildTuple<>>()

const string = "" as string
const number = 0 as number

//🧪 Usar o genérico number em vez de um literal para especificar o comprimento:
expectAssignable<BuildTuple<number, string>>([])

// 🧪 Uso comum:
expectAssignable<BuildTuple<3, string>>([string, string, string])
expectAssignable<BuildTuple<2, { a: number }>>([{ a: 1 }, { a: 1 }])
expectAssignable<BuildTuple<0, string>>([])
expectAssignable<BuildTuple<2, BuildTuple<3, number>>>([[number, number, number], [number, number, number]])

// 🧪 Com union:
expectAssignable<BuildTuple<2, (string | number)>>([string, number])
expectAssignable<BuildTuple<2, (string | number)>>([number, string])

// 🧪 Não atribuível:
expectNotAssignable<BuildTuple<2, string>>([string])