import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { ArrayTail } from '../index'

// #region 🧪 Tupla:
expectType<[1,2,3]>(T as ArrayTail<[0, 1, 2, 3]>)

//#region 🧪 Elemento único:
expectType<[]>(T as ArrayTail<[0]>) // 0 é o primeiro elemento e ele é sempre ignorado e não há mais nada além dele, por isso produz []

// #region 🧪 Tupla vazia:
expectType<[]>(T as ArrayTail<[]>)

// #region 🧪 Array genérico:
expectType<string[]>(T as ArrayTail<string[]>)
expectType<(0 | 1)[]>(T as ArrayTail<(0 | 1)[]>)
    
// #region 🧪 Readonly array:
expectType<readonly [1, 2]>(T as ArrayTail<readonly [0, 1, 2]>)

// #region 🧪 Elementos opcionais:
expectType<[1?]>(T as ArrayTail<[0, 1?]>)
expectType<[1?]>(T as ArrayTail<[0?, 1?]>)
expectType<[]>(T as ArrayTail<[0?]>)
    
// #region 🧪 Elementos rest ao final:
expectType<string[]>(T as ArrayTail<[0, ...string[]]>)
expectType<string[]>(T as ArrayTail<[0?, ...string[]]>)

//#region 🧪 Elemento rest à esquerda:
expectType<unknown[]>(T as ArrayTail<[...string[], 0]>) // Resultado preciso?
    
// #region 🧪 União de arrays:
expectType<[1] | ["b"]>(T as ArrayTail<[0, 1] | ["a", "b"]>)
    
// #region 🧪 Caso de any:
expectType<any[]>(T as ArrayTail<any>)
    
// #region 🧪 Retorna never:
expectType<never>(T as ArrayTail<never>)
