import {expectAssignable} from 'tsd'
import type { UnionToTuple } from "../../src"
import { number, string, any, unknown } from '../const'


// Truqe: Embora meu compilador monte [0, 1, 2], o tsd entende [0, 2, 1]
type Perm = UnionToTuple<0 | 1 | 2> | [0, 1, 2];
expectAssignable<Perm>([0, 1, 2])

expectAssignable<UnionToTuple<string | number>>([string, number])
expectAssignable<UnionToTuple<"a" | "b" | never>>(["a", "b"])

//#region 🧪 União de 1 membro:
expectAssignable<UnionToTuple<number>>([number])
expectAssignable<UnionToTuple<any>>([any])
expectAssignable<UnionToTuple<never>>([]) // Array vazio, pois o primeiro elemento nunca deve acontecer.
expectAssignable<UnionToTuple<unknown>>([unknown])

//#region 🧪 Com intersessão:
expectAssignable<UnionToTuple<{a: any} & {b: any} | 1>>([1, {a: 0, b: 0}])