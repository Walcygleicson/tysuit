import { expectAssignable, expectError } from "tsd"
import type { SplitFirst } from "../../src"

// expectAssignable<SplitFirst<"">>([])
// expectError<SplitFirst<''>>([]);
const string = "" as string

expectAssignable<SplitFirst<'Hello'>>(["H", "ello"]);
expectAssignable<SplitFirst<''>>(["", ""]);
expectAssignable<SplitFirst<'a'>>(["a", ""]);
expectAssignable<SplitFirst<'   '>>([" ", "  "]);

//#region 🧪 Espera erro:
expectError<SplitFirst<'Hello'>>([]);
expectError<SplitFirst<'Hello'>>(["H"]);
expectError<SplitFirst<''>>([]);

//#region 🧪 string, any e never:
const never = undefined as never
expectAssignable<SplitFirst<string>>([string, string]);
expectAssignable<SplitFirst<any>>(never)
expectAssignable<SplitFirst<never>>(never)

