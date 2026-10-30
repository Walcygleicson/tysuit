import {expectType} from 'tsd'
import type { UnionLength } from "../../src"

expectType<UnionLength<"hello" | (string & {})>>(2)
expectType<UnionLength<0 | 1 | 2>>(3)

//#region 🧪 Caso de boolean:
expectType<UnionLength<boolean>>(2)

//#region 🧪 União vazia:
expectType<UnionLength<never>>(0)

//#region 🧪 Único membro:
expectType<UnionLength<any>>(1)
expectType<UnionLength<unknown>>(1)
