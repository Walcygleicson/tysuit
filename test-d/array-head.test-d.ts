import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { ArrayHead } from '../index'

// #region 🧪 Tupla fixa:
expectType<0>(T as ArrayHead<[0, 1, 2]>)
expectType<string>(T as ArrayHead<[string, number]>)
expectType<0 | "a">(T as ArrayHead<[0 | "a", 1 | "b"]>)
    
// #region 🧪 Tupla vazia:
expectType<never>(T as ArrayHead<[]>)

//#region 🧪 Um único elemento:
expectType<1>(T as ArrayHead<[1]>)
    
// #region 🧪 Array genérico:
expectType<string>(T as ArrayHead<string[]>)
expectType<never>(T as ArrayHead<never[]>)
expectType<string | number>(T as ArrayHead<(string | number)[]>)
    
// #region 🧪 Readonly array:
expectType<0>(T as ArrayHead<readonly [0, 1, 2]>)
    
// #region 🧪 Elementos opcionais:
expectType<0>(T as ArrayHead<[0, 1?]>)
expectType<0 | undefined>(T as ArrayHead<[0?, 1?]>)
expectType<0 | "a" | undefined>(T as ArrayHead<[(0 | "a")?]>)
    
// #region 🧪 Elementos rest à direita:
expectType<0>(T as ArrayHead<[0, ...string[]]>)

//#region 🧪 Elementos rest à esquerda:
expectType<string | 0>(T as ArrayHead<[...string[], 0]>)
    
// #region 🧪 União de arrays:
expectType<0 | "a">(T as ArrayHead<[0, 1] | ["a", "b"]>)
    
// #region 🧪 Caso de 'any':
expectType<any>(T as ArrayHead<any>)
    
// #region 🧪 Retorna 'never':
expectType<never>(T as ArrayHead<never>)