import {expectType} from 'tsd'
import type { AsyncReturnType } from "../../src"
const string = "" as string
const number = 0 as number
const never = undefined as never
const any = undefined as any

type AsyncFn<T> = (...args: any[]) => PromiseLike<T>;

expectType<AsyncReturnType<AsyncFn<string>>>(string)
expectType<AsyncReturnType<AsyncFn<string | number>>>(number as string | number)

//#region 🧪 Retorna never e any:
expectType<AsyncReturnType<any>>(any)
expectType<AsyncReturnType<never>>(never)