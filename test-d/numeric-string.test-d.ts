import { expectType, expectError } from "tsd"
import type { NumericString } from "../src"

// expectType<NumericString>()
// expectError<NumericString>()

expectType<NumericString>("1");
expectType<NumericString>("-1");
expectType<NumericString>("-0.1");
expectType<NumericString>("001");
expectType<NumericString>("0000.01");
expectType<NumericString>("123");
expectType<NumericString>("0");
expectType<NumericString>("-0");
expectType<NumericString>("+1");
expectType<NumericString>("123e+2");
expectType<NumericString>("0x1");
expectType<NumericString>("  ") // Espaços é interpretado como 0?

expectError<NumericString>("1.1.");
expectError<NumericString>("");
expectError<NumericString>("0x1bcdefgh");
expectError<NumericString>(".");
expectError<NumericString>("-");