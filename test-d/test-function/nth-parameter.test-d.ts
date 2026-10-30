import { expectType } from 'tsd'
import type {NthParameter} from '../../src'

// expectType<NthParameter<>>()
const string = "" as string
const boolean = true as boolean
const number = 0 as number
const any = [] as any
const never = undefined as never


type F = (a: string, b: boolean, c?: number, ...d: any[]) => any;

expectType<NthParameter<F, 0>>(string)
expectType<NthParameter<F, 1>>(boolean)
expectType<NthParameter<F, 2>>(number as number | undefined)
expectType<NthParameter<F, 3>>(any)
expectType<NthParameter<(...args: string[]) => any, 0>>(string)

//🧪 never e any:
expectType<NthParameter<never, 0>>(never)
expectType<NthParameter<any, 0>>(never)

// 🧪 Indice fora de alcance:
expectType<NthParameter<F, -1>>(never)
expectType<NthParameter<F, 10>>(any) // Por conta do ..rest. Esperado
expectType<NthParameter<(a: string, b?: number) => any, 10>>(never)
expectType<NthParameter<(...args: string[]) => any, 10>>(string) // Por conta do ...rest. Esperado