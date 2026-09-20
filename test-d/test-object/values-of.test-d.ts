import { expectNotType, expectType } from "tsd"
import type { ValuesOf } from "../../src"

// expectType<ValuesOf<T>>()
// expectError<ValuesOf<T>>()

type T = {
    name: "John",
    age: 21,
    gender: "M",
    country?: "bra" | "eua"
}

const number = 0 as number

expectType<ValuesOf<T>>("John");
expectType<ValuesOf<T>>("M");
expectType<ValuesOf<T>>(21);
expectType<ValuesOf<T>>("bra");
expectType<ValuesOf<T>>("eua");
expectType<ValuesOf<T>>(undefined); // Por conta da propriedade opcional

expectNotType<ValuesOf<T>>("");
expectNotType<ValuesOf<T>>(20);
expectNotType<ValuesOf<T>>("m");
expectNotType<ValuesOf<T>>(number);


