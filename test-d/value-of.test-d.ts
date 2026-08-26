import { expectError, expectType } from "tsd"
import type { ValueOf } from "../src"

// expectType<ValueOf<T>>()
// expectError<ValueOf<T>>()

type T = {
    name: "John",
    age: 21,
    gender: "M"
}

const number = 0 as number

expectType<ValueOf<T>>("John");
expectType<ValueOf<T>>("M");
expectType<ValueOf<T>>(21);

expectError<ValueOf<T>>("");
expectError<ValueOf<T>>(20);
expectError<ValueOf<T>>("m");
expectError<ValueOf<T>>(number);


