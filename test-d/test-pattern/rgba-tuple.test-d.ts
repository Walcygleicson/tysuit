import { expectAssignable, expectError } from "tsd"
import type { RGBATuple } from "../../src"

// expectAssignable<RGBATuple>([])
// expectError<RGBATuple>([])

const number = 0 as number

expectAssignable<RGBATuple>([23, 56, 255, 0.5]);
expectAssignable<RGBATuple>([12, 233, 1, 0]);
expectAssignable<RGBATuple>([0, 0, 0, 1]);

//#region 🧪 Espera erro:
expectError<RGBATuple>([0, 0, 0, 1.2]);
expectError<RGBATuple>([0, 0, 0, -1])
expectError<RGBATuple>([0, 0, 0, 2]);
expectError<RGBATuple>([0, 0, 0]);
expectError<RGBATuple>([number, 0, 0, 1]); //O tipo 'number' não pode ser atribuído ao tipo 'R'.ts(2322)