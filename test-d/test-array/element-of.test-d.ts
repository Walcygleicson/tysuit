import {expectType} from 'tsd'
import type { ElementOf } from "../../src"
import {number, unknown, never, any, string} from "../const"

//#region 🧪 Tupla fixa:
expectType<ElementOf<[number | string]>>(number as number | string)
expectType<ElementOf<[1, 2, 3]>>(3 as 1 | 2 | 3)

//#region 🧪 Array genérico:
expectType<ElementOf<unknown[]>>(unknown)

//#region 🧪 Elemento ...rest:
expectType<ElementOf<[number, ...[]]>>(number)
expectType<ElementOf<[any, ...string[]]>>(any) // any | string colapsa para any
expectType<ElementOf<[0, 1, ...string[]]>>(string as 0 | 1 | string)

//#region 🧪 Elemento opcional:
expectType<ElementOf<[1, 2, string?]>>( undefined as 1 | 2 | string | undefined) // Elemento opcional produz undefined.

//#region 🧪 União:
expectType<ElementOf<[1, 2] | [string, true]>>(true as 1 | 2 | string | true)

//#region 🧪 Caso de any:
expectType<ElementOf<any>>(any)
expectType<ElementOf<any | any[]>>(any)

//#region 🧪 Retorna never:
expectType<ElementOf<[]>>(never)
expectType<ElementOf<never>>(never)
