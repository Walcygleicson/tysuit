import {expectAssignable, expectNotAssignable} from 'tsd'
import type { AnyFunction } from '../../src'

// expectAssignable<AnyFunction>()
// expectNotAssignable<AnyFunction>()
const any = undefined as any

expectAssignable<AnyFunction>((...a: any[]) => { });
expectAssignable<AnyFunction>((): unknown => { return null });
expectAssignable<AnyFunction>(function fn(a: string, b: number): string { return "" })
expectAssignable<AnyFunction<unknown>>(() => { });
expectAssignable<AnyFunction<string>>(() => { return "" });
expectAssignable<AnyFunction>((a) => { });
expectAssignable<AnyFunction>((a) => {
    expectAssignable<typeof a>(any);
});

expectNotAssignable<AnyFunction<string>>(()=>{});
