import { expectAssignable, expectError } from "tsd"
import type { RGBTuple } from "../../src"

// expectAssignable<RGBTuple>([])
// expectError<RGBTuple>([])

expectAssignable<RGBTuple>([0, 22, 255] as RGBTuple);
expectAssignable<RGBTuple>([0, 0, 0] as RGBTuple);
expectAssignable<RGBTuple>([255, 255, 255] as RGBTuple);

//#region 🧪 Espera erro:
expectError<RGBTuple>([]);
expectError<RGBTuple>([0, 0, 256]);
expectError<RGBTuple>([0, 0, -1]);
expectError<RGBTuple>([0, 0, 1.5]);
expectError<RGBTuple>([0, 0, 0, 255]);// ...A origem tem 4 elementos, mas o destino permite somente 3.ts(2345)