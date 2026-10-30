import { expectType, expectNotType } from 'tsd'
import type { ArrayHead } from "../../src"
import { any, never, string, unknown } from "../const"
    

// #region 🧪 Tupla fixa:
expectType<ArrayHead<[0, 1, 2]>>(0)
expectType<ArrayHead<[string, number]>>(string)
expectType<ArrayHead<[1]>>(1)
    
// #region 🧪 Tupla vazia:
expectType<ArrayHead<[]>>(never)
    
// #region 🧪 Array genérico:
expectType<ArrayHead<string[]>>(string)
    
// #region 🧪 Readonly array:
expectType<ArrayHead<readonly [0, 1, 2]>>(0)
    
// #region 🧪 Elementos opcionais:
expectType<ArrayHead<[0, 1?]>>(0)
expectType<ArrayHead<[0?, 1?]>>(undefined as 0 | undefined)
    
// #region 🧪 Elementos ...rest:
expectType<ArrayHead<[0, ...string[]]>>(0)

//#region 🧪 Elementos rest à esquerda:
expectType<ArrayHead<[...string[], 0]>>(0 as string | 0)
    
// #region 🧪 União de arrays:
expectType<ArrayHead<[0, 1] | ["a", "b"]>>(0 as 0 | "a")
    
// #region 🧪 União de elementos:
expectType<ArrayHead<[0 | 1, "a"]>>(1 as 0 | 1)
expectNotType<ArrayHead<[0 | 1, "a"]>>(2)
    
// #region 🧪 Caso de any:
expectType<ArrayHead<any>>(any)
    
// #region 🧪 Retorna never:
expectType<ArrayHead<never>>(never)