import {expectType} from 'tsd'
import type { IsLowercase } from "../../src"


//#region 🧪 Verdadeiro:
expectType<IsLowercase<"oi">>(true)
expectType<IsLowercase<"1oi">>(true)
expectType<IsLowercase<" oi ">>(true)
expectType<IsLowercase<"[ôì">>(true)

//#region 🧪 Falso:
expectType<IsLowercase<"">>(false)
expectType<IsLowercase<" ">>(false)
expectType<IsLowercase<"1">>(false)
expectType<IsLowercase<"Oi">>(false)
expectType<IsLowercase<"OI">>(false)
expectType<IsLowercase<"1OI">>(false)

//#region 🧪 string, any e never:
expectType<IsLowercase<string>>(false)
expectType<IsLowercase<any>>(false)
expectType<IsLowercase<never>>(false)