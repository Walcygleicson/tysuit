import { expectAssignable, expectNotAssignable } from "tsd"
import type { ArrayTail } from "../../src"

expectAssignable<ArrayTail<[string, number, boolean]>>([1, true])
expectAssignable<ArrayTail<[]>>([])
expectAssignable<ArrayTail<[string, number?, boolean?]>>([1, true])
expectAssignable<ArrayTail<[string, number?, boolean?]>>([1])
expectAssignable<ArrayTail<[any, ...string[]]>>([""])

// Não atribuível:
expectNotAssignable<ArrayTail<[string, number?, boolean?]>>([true])