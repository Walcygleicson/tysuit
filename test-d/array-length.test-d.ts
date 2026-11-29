import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { ArrayLength } from '../index'
    

// #region 🧪 Tupla fixa:
expectType<3>(T as ArrayLength<[1, 2, 3]>)
    
// #region 🧪 Tupla vazia:
expectType<0>(T as ArrayLength<[]>)
    
// #region 🧪 Array genérico:
expectType<number>(T as ArrayLength<number[]>)
expectType<number>(T as ArrayLength<(string | number)[]>)
    
// #region 🧪 Readonly array:
expectType<3>(T as ArrayLength<readonly [1, 2, 3]>)
    
// #region 🧪 Elementos opcionais:
expectType<1 | 2>(T as ArrayLength<[1, 2?]>)

//#region 🧪 Todos os elementos opcionais:
expectType<0 | 1 | 2>(T as ArrayLength<[1?, 2?]>)
expectType<0 | 1>(T as ArrayLength<[1?]>)
    
// #region 🧪 Elementos ...rest:
expectType<number>(T as ArrayLength<[1, 2, ...string[]]>)
expectType<number>(T as ArrayLength<[...string[], 1, 2]>)
    
// #region 🧪 União de arrays:
expectType<1 | 2>(T as ArrayLength<[1] | [1, 2]>)
expectType<number>(T as ArrayLength<[1] | [1, ...string[]]>)
expectType<0 | 1 | 2>(T as ArrayLength<[1?] | [1, 2]>)
    
// #region 🧪 União de elementos:
expectType<2>(T as ArrayLength<["a" | "b", 1 | 2]>)
    
// #region 🧪 Caso de 'any':
expectType<any>(T as ArrayLength<any>)
    
// #region 🧪 Caso de 'never':
expectType<never>(T as ArrayLength<never>)