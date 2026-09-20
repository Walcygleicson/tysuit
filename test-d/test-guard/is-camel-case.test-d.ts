import {expectType} from 'tsd'
import type { IsCamelCase } from "../../src"

//#region 🧪 Verdadeiro:
expectType<IsCamelCase<"hello">>(true)
expectType<IsCamelCase<"helloWorld">>(true)
expectType<IsCamelCase<"helloWORLD">>(true)

//#region 🧪 Falso:
expectType<IsCamelCase<"hello World">>(false)
expectType<IsCamelCase<" helloWorld">>(false)
expectType<IsCamelCase<"HELLO_WORLD">>(false)
expectType<IsCamelCase<"HelloWorld">>(false)
expectType<IsCamelCase<"hello-World">>(false)
expectType<IsCamelCase<"hello.World">>(false)
expectType<IsCamelCase<"hello.World">>(false)
expectType<IsCamelCase<"">>(false)
expectType<IsCamelCase<" ">>(false)
expectType<IsCamelCase<"1">>(false)
expectType<IsCamelCase<"1helloWorld">>(false) // Por regra, não pode começar com dígitos.

//#region 🧪 string, any e never:
expectType<IsCamelCase<string>>(false)
expectType<IsCamelCase<any>>(false)
expectType<IsCamelCase<never>>(false)

