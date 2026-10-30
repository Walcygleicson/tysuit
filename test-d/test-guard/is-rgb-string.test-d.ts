import {expectType} from 'tsd'
import type { IsRGBString } from "../../src"

//#region 🧪 Verdadeiro:
expectType<IsRGBString<"25;23;244">>(true)
expectType<IsRGBString<"0;0;2">>(true)

//#region 🧪 Falso:
expectType<IsRGBString<"25; 34; 12">>(false)
expectType<IsRGBString<"25;32;256">>(false)
expectType<IsRGBString<"-1;23;45">>(false)
expectType<IsRGBString<"01;23;32">>(false)

//#region 🧪 União:
expectType<IsRGBString<"23;34;233" | "32;65;233">>(true)
expectType<IsRGBString<"23;32;45" | "32;32;266">>(false)
expectType<IsRGBString<"23;43;4" | any>>(false)
expectType<IsRGBString<'23;43;4' | string>>(false)

//#region 🧪 Não literais:
expectType<IsRGBString<any>>(false)
expectType<IsRGBString<string>>(false)
expectType<IsRGBString<never>>(false)