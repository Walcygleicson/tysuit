import {expectType} from 'tsd'
import type { StringLength } from "../../src"

//#region 🧪 Retorna o comprimento lietral:
expectType<StringLength<"hello">>(5)
expectType<StringLength<"">>(0)
expectType<StringLength<" ">>(1)

//#region 🧪 Retorna uma união de literais:
expectType<StringLength<`a${"b" | "bc"}`>>(2 as (2 | 3))
expectType<StringLength<`a${'b' | 'bc'}`>>(3 as (2 | 3));
expectType<StringLength<"a" | "ab">>(1 as (1 | 2))
expectType<StringLength<'a' | 'ab'>>(2 as 1 | 2)
expectType<StringLength<"a" | "bc" | never>>(1 as (1 | 2)) // Este resultado vem pois o terceiro membro "never", nunca deve acontecer, logo apenas "a" e "bc" não filtrados.


//#region 🧪 Retorna number:
const number = 0 as number
expectType<StringLength<`a${string}`>>(number) // O tipo não consegue garantir um comprimento fixo
expectType<StringLength<string>>(number)
expectType<StringLength<"a" | `a${string}`>>(number) // O tipo não consegue garantir o compriemnto de um dos membros. O resultado interno é 1 | number, porém a união colapsa para number.
expectType<StringLength<"a" | "bc" | string>>(number)


//#region 🧪 Retorna never:
const never = undefined as never
expectType<StringLength<"a" | "bc" | any>>(never) // O tipo não pode inferir o comprimento do tipo any.
expectType<StringLength<any>>(never)
expectType<StringLength<never>>(never)