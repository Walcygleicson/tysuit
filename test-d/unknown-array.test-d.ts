import { expectType } from 'tsd'
import { T } from './test-helpers'
import type { UnknownArray } from '../index'

//#region 🧪 Básico:
expectType<readonly unknown[]>(T as UnknownArray)

// #region 🧪 Tupla fixa:
const a1: UnknownArray = [1, "", true]
    
// #region 🧪 Tupla vazia:
const b1: UnknownArray = []
    
// #region 🧪 Array genérico:
const c1: UnknownArray = [""] as string[]
    
// #region 🧪 Readonly array:
const d1: UnknownArray = [] as readonly[]
    
// #region 🧪 Caso de any:
const e1: UnknownArray = null as any
    
// #region 🧪 Caso de 'never':
const f1: UnknownArray = null as never

//#region 🧪 Teste de erro:
//@ts-expect-error
const g1: UnknownArray = {}
//@ts-expect-error
const g2 :UnknownArray = undefined