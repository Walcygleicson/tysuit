import { expectType } from "tsd"
import type { IsUppercase } from "../src"

// expectType<IsUppercase<"">>()

expectType<IsUppercase<"HI">>(true)
expectType<IsUppercase<" HI ">>(true)
expectType<IsUppercase<"1HI">>(true)
expectType<IsUppercase<" 1.Ã">>(true)

expectType<IsUppercase<string>>(false)
expectType<IsUppercase<"">>(false)
expectType<IsUppercase<' '>>(false)
expectType<IsUppercase<'   a'>>(false);
expectType<IsUppercase<'abc'>>(false);
expectType<IsUppercase<'Abc'>>(false);
expectType<IsUppercase<'ABCd'>>(false);
expectType<IsUppercase<'12a'>>(false);
expectType<IsUppercase<'.a'>>(false);
expectType<IsUppercase<' 1.ã'>>(false);