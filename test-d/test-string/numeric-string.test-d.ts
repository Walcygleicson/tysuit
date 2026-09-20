import { expectType, expectError } from "tsd"
import type { NumericString } from "../../src"

// expectType<NumericString>()
// expectError<NumericString>()

expectType<NumericString>("1" as NumericString);
expectType<NumericString>("-1" as NumericString);
expectType<NumericString>("-0.1" as NumericString);
expectType<NumericString>("001" as NumericString);
expectType<NumericString>("0000.01" as NumericString);
expectType<NumericString>("123" as NumericString);
expectType<NumericString>("0" as NumericString);
expectType<NumericString>("-0" as NumericString);
expectType<NumericString>("+1" as NumericString);
expectType<NumericString>("123e+2" as NumericString);
expectType<NumericString>("0x1" as NumericString);
expectType<NumericString>("  " as NumericString) // Espaços é interpretado como 0?

//#region 🧪 Espera erro:
expectError<NumericString>("1.1.");
expectError<NumericString>("");
expectError<NumericString>("0x1bcdefgh");
expectError<NumericString>(".");
expectError<NumericString>("-");