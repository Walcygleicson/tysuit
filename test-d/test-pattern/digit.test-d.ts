import {expectType} from 'tsd'
import type { Digit } from "../../src"

expectType<Digit<"123">>("123")
expectType<Digit<"0">>("0")

//#region 🧪 Never:
const never = undefined as never
expectType<Digit<"">>(never)
expectType<Digit<"abc">>(never)

//#region 🧪 Não literal:
expectType<Digit<string>>(never)
expectType<Digit<never>>(never)
expectType<Digit<any>>(never)
