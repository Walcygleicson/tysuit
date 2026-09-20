import { expectType } from 'tsd'
import type {FirstParameter} from '../../src'

// expectType<FirstParameter<>>()
const string = "" as string
const number = 0 as number
const never = undefined as never
const any = undefined as any

expectType<FirstParameter<(a: string, b: number) => any>>(string);
expectType<FirstParameter<(a?: string, b?: number) => any>>(string)
expectType<FirstParameter<(a?: number, b?: string) => any>>(number)
expectType<FirstParameter<(...args: number[]) => any>>(number)
expectType<FirstParameter<() => any>>(never)
expectType<FirstParameter<(a?: any) => any>>(any)
expectType<FirstParameter<(a: undefined) => any>>(undefined)
expectType<FirstParameter<(...args: any[])=> any>>(any)

// any e never
expectType<FirstParameter<never>>(never)
expectType<FirstParameter<any>>(never)