import {expectAssignable, expectNotAssignable} from 'tsd'
import type { AsyncFunction } from "../../src"

expectAssignable<AsyncFunction>(async function (...args: unknown[]): Promise<unknown> { return Promise })
expectAssignable<AsyncFunction<string>>(async function (...args: unknown[]): Promise<string> { return new Promise(() => { }) })
expectAssignable<AsyncFunction<string, number[]>>(async function (...args: number[]): Promise<string> { return new Promise(() => { }) })
expectAssignable<AsyncFunction<string, any[]>>(async function (...args: number[]): Promise<string> { return new Promise(() => { }) })

//#region 🧪 Não atribuível:
expectNotAssignable<AsyncFunction<string>>(async function (...args: unknown[]): Promise<number> { return new Promise(() => { }) })
