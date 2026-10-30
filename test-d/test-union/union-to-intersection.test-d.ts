import {expectType} from 'tsd'
import type { UnionToIntersection } from "../../src"

const any = undefined as any
const never = undefined as never
const unknown = undefined as unknown

type U = { a: any } | { b?: any };

expectType<UnionToIntersection<U>>({ a: 0, b: undefined } as { a: any; } & { b?: any; })
expectType<UnionToIntersection<U | { a: () => void }>>({ a: () => { } } as { a: any; } & { b?: any; } & { a: () => void; })
expectType<UnionToIntersection<U | never>>({a: 0, b: undefined} as {a: any} & {b?: any})

//#region 🧪 Caso de any e never:
expectType<UnionToIntersection<any>>(any)
expectType<UnionToIntersection<never>>(never)
expectType<UnionToIntersection<unknown>>(unknown)