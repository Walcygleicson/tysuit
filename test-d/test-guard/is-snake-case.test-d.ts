import {expectType} from 'tsd'
import type { IsSnakeCase } from "../../src"

//#region 🧪 Verdadeiro:
expectType<IsSnakeCase<"hello_world">>(true)
expectType<IsSnakeCase<"0_1">>(true)

//#region 🧪 Falso:
expectType<IsSnakeCase<"hello_">>(false)
expectType<IsSnakeCase<"hello">>(false)
expectType<IsSnakeCase<"hello">>(false)
expectType<IsSnakeCase<"HELLO_WORLD">>(false)
expectType<IsSnakeCase<"Hello_World">>(false)
expectType<IsSnakeCase<"hello-world">>(false)
expectType<IsSnakeCase<"">>(false)
expectType<IsSnakeCase<" ">>(false)
expectType<IsSnakeCase<"_">>(false)

//#region 🧪 Não literal:
expectType<IsSnakeCase<`hello_${string}`>>(false) // O tipo não consegue garantir que tudo depois de "hello_" esteja escrito corretamente.
expectType<IsSnakeCase<string>>(false)
expectType<IsSnakeCase<any>>(false) 
expectType<IsSnakeCase<never>>(false)