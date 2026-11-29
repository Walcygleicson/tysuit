import { expectType } from 'tsd'
import type { FirstParameter } from '../index'
const string = "" as string,
    number = 0 as number,
    any = null as any,
    never = null as never,
    unknown = null as unknown

//#region 🧪 Parâmetros obrigatórios:
expectType<FirstParameter<(a: string, b: number) => any>>(string);

//#region 🧪 Parâmetros opcionais:
expectType<FirstParameter<(a?: string, b?: number) => any>>(string as string | undefined)
expectType<FirstParameter<(a?: number, b?: string) => any>>(number as number | undefined)

//#region 🧪 Parâmetros ...rest:
expectType<FirstParameter<(...args: number[]) => any>>(number) // Seria melhor retornar apenas number, já que o parametro não tem notação de opcionalidade <?> ?
expectType<FirstParameter<(...args: any[])=> any>>(any) // Mas aqui só retorna any sem o undefined?

//#region 🧪 Sem parâmetros:
expectType<FirstParameter<() => any>>(never)

//#region 🧪 Unico parâmetro:
expectType<FirstParameter<(a?: any) => any>>(any)
expectType<FirstParameter<(a: undefined) => any>>(undefined)

//#region 🧪 União de funções:
expectType<FirstParameter<((a: string, b: boolean)=> void) | ((x: number, y: boolean)=> void)>>(number as string | number)

//#region 🧪 Parâmetro de união:
expectType<FirstParameter<(a: string | number) => void>>(string as string | number)

//#region 🧪 Sobrecarga:

function fn(a: string, b: 123): void
function fn(a: number, b: boolean): void
function fn(a: any, b: any): void{ }

expectType<FirstParameter<typeof fn>>(number) // Pega apenas a ultima sobrecarga.

//#region 🧪 Parâmetro genérico:
expectType<FirstParameter<<T>(a: T, b: boolean)=> void>>(unknown)
expectType<FirstParameter<<T extends "a" | "b">(a: T, b: boolean)=> void>>("a" as "a" | "b")

//#region 🧪 Caso de 'any':
expectType<FirstParameter<any>>(unknown)

//#region 🧪 Caso de 'never':
expectType<FirstParameter<never>>(never)