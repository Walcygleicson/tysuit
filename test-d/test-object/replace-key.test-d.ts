import {expectType} from 'tsd'
import type { ReplaceKey } from "../../src"
import { number, string, any } from '../const'
import type { Expect } from "../utils";

type T = {
    a: number,
    b?: string,
};

expectType<ReplaceKey<T, "b", { foo: 1 }>>({ a: number, foo: 1 } as { a: number, foo: 1 })

//#region 🧪 Multiplas propriedades para inserção:
expectType<ReplaceKey<T, "b", { foo: number, bar: string }>>({ a: number, bar: string, foo: number })

//#region 🧪 União de chaves para substituição:
expectType<ReplaceKey<T, "a" | "b", { foo: number, bar: string, lu?: boolean }>>({ bar: string, foo: number, lu: undefined } as { foo: number, bar: string, lu?: boolean })

//#region 🧪 União:
expectType<ReplaceKey<T, "a", {foo: string} | {bar: number}>>({bar: number, foo: string, b: undefined} as {foo: string, b?: string} | {bar: number, b?: string})

//#region 🧪 Testar se readonly é mantido:
type _0 = Expect.ReadonlyKey<ReplaceKey<{ a: number }, "a", { readonly foo: string }>, "foo">

//#region 🧪 Objeto vazio:
expectType<ReplaceKey<T, "a", {}>>({b: undefined} as {b?: string})

//#region 🧪 any:
expectType<ReplaceKey<any, any, any>>(any)
expectType<ReplaceKey<any, any, { foo: string }>>(any)
expectType<ReplaceKey<T, any, { foo: string }>>({ foo: string })
expectType<ReplaceKey<T, "a", any>>(any)
