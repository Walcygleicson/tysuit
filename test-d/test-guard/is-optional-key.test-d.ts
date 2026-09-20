import { expectType } from "tsd"
import type { IsOptionalKey } from "../../src"

// expectType<IsOptionalKey<>>()

type T = { optional?: boolean, required: boolean, readonly optReadonly?: boolean }

// 🧪 Verdadeiro:
expectType<IsOptionalKey<T, "optional">>(true)
expectType<IsOptionalKey<T, "optReadonly" | "optional">>(true)

//🧪 Falso:
expectType<IsOptionalKey<T, "required">>(false)
expectType<IsOptionalKey<T, "optional" | "required">>(false)

//🧪 never e any: Deve retornar false para todos.
expectType<IsOptionalKey<T, never>>(false)
expectType<IsOptionalKey<T, any>>(false)
expectType<IsOptionalKey<any, any>>(false)
expectType<IsOptionalKey<never, any>>(false)
expectType<IsOptionalKey<any, never>>(false)
expectType<IsOptionalKey<never, never>>(false)