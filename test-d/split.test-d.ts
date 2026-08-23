import { expectAssignable } from "tsd"
import type { Split } from "../src"

// expectAssignable<Split<>>()

expectAssignable<Split<"Foo">>(["F", "o", "o"])
expectAssignable<Split<"">>([])
expectAssignable<Split<`+${123}`>>(["+", "1", "2", "3"])
expectAssignable<Split<`+${string}`>>(["+"])
expectAssignable<Split<string>>([])
expectAssignable<Split<`${34n}`>>(["3", "4"])
expectAssignable<Split<" ">>([" "])

expectAssignable<Split<`+${any}`>>(["+", ""]) // ⚠️