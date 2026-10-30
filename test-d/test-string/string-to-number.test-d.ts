import { expectType} from "tsd"
import type { StringToNumber } from "../../src"


expectType<StringToNumber<"1">>(1)
expectType<StringToNumber<"0.0">>(0)
expectType<StringToNumber<"0.0000">>(0)
expectType<StringToNumber<"0.0000000000000000000000">>(0)
expectType<StringToNumber<"-0.0">>(0)
expectType<StringToNumber<"-1">>(-1)
expectType<StringToNumber<"-1.5">>(-1.5)
expectType<StringToNumber<"0">>(0)
expectType<StringToNumber<"-1.00000001">>(-1.00000001)
expectType<StringToNumber<"1000000000">>(1000000000)
expectType<StringToNumber<"-0">>(0)

//#region 🧪 Resulta em never:
const never = undefined as never
expectType<StringToNumber<" ">>(never)
expectType<StringToNumber<"">>(never)
expectType<StringToNumber<" 1 ">>(never) // Com espaços
expectType<StringToNumber<"001">>(never)
expectType<StringToNumber<"0x1">>(never)
expectType<StringToNumber<"+1">>(never)
expectType<StringToNumber<any>>(never)
expectType<StringToNumber<never>>(never)
expectType<StringToNumber<string>>(never)
expectType<StringToNumber<"0.0-1">>(never)
expectType<StringToNumber<"0.000000.0">>(never)