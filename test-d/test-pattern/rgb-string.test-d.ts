import {expectError, expectNotType, expectType} from 'tsd'
import type { RGBString } from "../../src"

//#region 🧪 Sem parâmetro ou string:
expectType<RGBString>("23;12;32")
expectType<RGBString<string>>("32;45;2")
expectNotType<RGBString>("-12;3;2")

//#region 🧪 Com parâmetro:
expectType<RGBString<"50;200;50">>("50;200;50")

//#region 🧪 União:
expectType<RGBString<string | "23;4;32">>("32;3;4") // Colpasa para string = _RGBString
expectType<RGBString<"0;0;0" | "1;1;1">>("0;0;0" as "0;0;0" | "1;1;1")

//#region 🧪 ❌ Espera erro:
expectError<RGBString>("-12;3;21") // Valor negativo
expectError<RGBString>("1.5;3;23") // Valor float
expectError<RGBString>("34; 12; 32") // Espaços

//#region 🧪 Retorna never:
const never = undefined as never
expectType<RGBString<"0;23;267">>(never) // Canal B fora do limite 255
expectType<RGBString<"0; 34; 1">>(never) // Espaços
expectType<RGBString<"1.5;2;34">>(never) // Float
expectType<RGBString<never>>(never)
expectType<RGBString<any>>(never)