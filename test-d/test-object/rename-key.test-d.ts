import {expectAssignable, expectType} from 'tsd'
import type { RenameKey } from "../../src"
import type { Expect } from '../utils';
import {any} from "../const"

type T1 = {
    a: any,
    b: any,
    c?: any,
    readonly d: any
};

type T2 = { a: number; b: number };


expectAssignable<RenameKey<T1, "b", "foo">>({ a: any, foo: any, c: undefined, d: any })

//#region 🧪 Testar se readonly é mantido:
type _0 = Expect.ReadonlyKey<RenameKey<T1, "d", "foo">, "foo">;

//#region 🧪 União: Renomear 1 chave para para união de chaves - Cada chave da união torna-se uma nova chave que herda o tipo da chave antiga:
expectType<RenameKey<T2, "b", "foo" | "bar">>({ a: 1, foo: 1, bar: 1 })

//#region 🧪 União: Renomear união de chaves por uma chave - As chaves antigas sao substitídas pela chave nova:
expectType<RenameKey<T2, "a" | "b", "foo">>({ foo: 1 })

//#region 🧪 União: Renomear uma união de chaves por outra de mesmo comprimento
expectType<RenameKey<T2, "a" | "b", "foo" | "bar">>({ bar: 1, foo: 1 })
expectAssignable<RenameKey<T1, "c" | "d", "foo" | "bar">>({a: any, b: any, bar: undefined, foo: undefined})

//#region 🧪 any:
expectType<RenameKey<any, any, any>>({} as { [x: string]: any })
expectType<RenameKey<any, "foo", "bar">>({} as { [x: string]: any })
expectType<RenameKey<T2, any, "foo">>({ foo: 1 }) // Substitui tudo por "foo": number
expectType<RenameKey<{ a: number, b: string }, any, "foo">>({ foo: "oi" } as { foo: string | number }) // "foo" herda uma união dos tipos das props antigas
