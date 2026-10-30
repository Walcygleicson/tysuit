import { expectType } from 'tsd'
import type { ArrayTail } from "../../src"
import {any, boolean, never, number, string} from "../const"

// #region 🧪 Tupla fixa:
expectType<ArrayTail<[0, 1, 2, 3]>>([1, 2, 3])

//#region 🧪 Elemento único:
expectType<ArrayTail<[0]>>([])

// #region 🧪 Tupla vazia:
expectType<ArrayTail<[]>>([])

// #region 🧪 Array genérico:
expectType<ArrayTail<string[]>>([string] as string[])
expectType<ArrayTail<never[]>>([] as never[])
    
// #region 🧪 Readonly array:
expectType<ArrayTail<readonly [0, 1, 2]>>([1, 2] as readonly [1, 2])

// #region 🧪 Elementos opcionais:
expectType<ArrayTail<[string, boolean, number?]>>([boolean, undefined] as [boolean, number?])
    
// #region 🧪 Elementos ...rest:
expectType<ArrayTail<[string, boolean, ...number[]]>>([boolean, ...[number, number]] as [boolean, ...number[]])
expectType<ArrayTail<[0, 1, ...string[]]>>([1, ...[string]] as [1, ...string[]])
    
// #region 🧪 União de arrays:
expectType<ArrayTail<[0, 1, 2] | ["a", "b", "c"]>>([1, 2] as [1, 2] | ["b", "c"])
    
// #region 🧪 Caso de any:
expectType<ArrayTail<any>>([any] as any[])
    
// #region 🧪 Retorna never:
expectType<ArrayTail<never>>(never)