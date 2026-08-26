import { expectAssignable, expectError } from "tsd"
import type { SplitFirst } from "../src"

// expectAssignable<SplitFirst<"">>([])
// expectError<SplitFirst<''>>([]);

expectAssignable<SplitFirst<'Hello'>>(["H", "ello"]);
expectAssignable<SplitFirst<''>>(["", ""]);
expectAssignable<SplitFirst<string>>(["", ""]);
expectAssignable<SplitFirst<'a'>>(["a", ""]);

expectError<SplitFirst<'Hello'>>([]);
expectError<SplitFirst<'Hello'>>(["H"]);
expectError<SplitFirst<''>>([]);