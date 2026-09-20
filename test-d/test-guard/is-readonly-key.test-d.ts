import { expectType } from "tsd"
import type { IsReadonlyKey } from "../../src"

// expectType<IsReadonlyKey<T, "">>()

const WS = Symbol()
const RS = Symbol()
type T = {
    w1: number;
    w2?: number;
    w3: { readonly a: 1 };
    [WS]: number

    readonly r1: number;
    readonly r2?: number;
    readonly r3: number | undefined
    readonly r4: never
    readonly [RS]: number
};

//🧪 Falso:
expectType<IsReadonlyKey<T, 'w1'>>(false);
expectType<IsReadonlyKey<T, 'w2'>>(false);
expectType<IsReadonlyKey<T, 'w3'>>(false);
expectType<IsReadonlyKey<T, typeof WS>>(false);

//🧪 Verdadeiro:
expectType<IsReadonlyKey<T, 'r1'>>(true);
expectType<IsReadonlyKey<T, 'r2'>>(true);
expectType<IsReadonlyKey<T, 'r3'>>(true);
expectType<IsReadonlyKey<T, 'r4'>>(true);
expectType<IsReadonlyKey<T, typeof RS>>(true);

//🧪 any e never
expectType<IsReadonlyKey<T, never>>(false);
expectType<IsReadonlyKey<T, any>>(false);
expectType<IsReadonlyKey<any, any>>(false);
expectType<IsReadonlyKey<never, any>>(false);
expectType<IsReadonlyKey<never, never>>(false);

//🧪 União:
expectType<IsReadonlyKey<T, 'r1' | any>>(false);
expectType<IsReadonlyKey<T, 'r1' | never>>(true);
expectType<IsReadonlyKey<T, any | never>>(false); 
expectType<IsReadonlyKey<T, 'w1' | "w2">>(false);
expectType<IsReadonlyKey<T, 'r1' | "r2" | "w1">>(false);

expectType<IsReadonlyKey<T, 'r1' | "r2" | "r3">>(true);