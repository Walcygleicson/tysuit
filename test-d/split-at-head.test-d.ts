import { expectAssignable, expectError } from "tsd"
import type { SplitAtHead } from "../src"

// expectAssignable<SplitAtHead<"">>([])
// expectError<SplitAtHead<''>>([]);

expectAssignable<SplitAtHead<'Hello'>>(["H", "ello"]);
expectAssignable<SplitAtHead<''>>(["", ""]);
expectAssignable<SplitAtHead<string>>(["", ""]);
expectAssignable<SplitAtHead<'a'>>(["a", ""]);

expectError<SplitAtHead<'Hello'>>([]);
expectError<SplitAtHead<'Hello'>>(["H"]);
expectError<SplitAtHead<''>>([]);