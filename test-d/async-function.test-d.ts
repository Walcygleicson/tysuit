import { T, expectType, expectAssignable } from './'
import type { AsyncFunction } from '../index'

const promise = new Promise(()=>{})

//#region 🧪 Padrão:
expectType<(...args: any[]) => PromiseLike<unknown>>(T as AsyncFunction)
expectAssignable<() => PromiseLike<any>>(T as AsyncFunction)
const _1: AsyncFunction = async function (): Promise<{}>{ return new Promise(() => { }) }
const _2: AsyncFunction<number[]> = async function() {return promise as Promise<[0, 1, 2]>}

//#region 🧪 Parâmetro tipado:
expectType<(...args: string[]) => PromiseLike<{}>>(T as AsyncFunction<{}, string[]>)
const _3: AsyncFunction<unknown, [string, number]> = async function(a: string, b: number){return promise}

//#region 🧪 Teste de erros:
//@ts-expect-error
const _4: AsyncFunction<number[]> = async function () { return promise as Promise<[0, 1, "foo"]> }
//@ts-expect-error
const _5: AsyncFunction<unknown, [string, number]> = async function(a: string, b: boolean){return promise}