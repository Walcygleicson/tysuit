import type { OmitReadonly } from "../../src";
import { expectAssignable, expectNotAssignable } from "tsd";

const RS = Symbol()
const WS = Symbol()
type T = {
    readonly ro1: number;
    readonly ro2?: number;
    readonly [RS]: number;

    w1: number;
    w2?: number;
    w3: number | undefined
    [WS]: number
};

expectAssignable<OmitReadonly<T>>({w1: 0, w2: 0, w3: undefined, [WS]: 0})
expectAssignable<OmitReadonly<{readonly a: number}>>({})
expectNotAssignable<OmitReadonly<T>>({[RS]: 0, ro1: 0, ro2: 0})