import {expectType} from 'tsd'
import type { IsPascalCase } from "../../src"

//#region 🧪 Verdadeiro:
expectType<IsPascalCase<"Hello">>(true)
expectType<IsPascalCase<"HelloWorld">>(true)
expectType<IsPascalCase<"Ae">>(true)

//#region 🧪 Falso:
expectType<IsPascalCase<"A">>(false)
expectType<IsPascalCase<"helloWorld">>(false)
expectType<IsPascalCase<"HELLO">>(false)
expectType<IsPascalCase<"hello-world">>(false)
expectType<IsPascalCase<"hello_world">>(false)
expectType<IsPascalCase<"hello.world">>(false)
expectType<IsPascalCase<"Hello.World">>(false)
expectType<IsPascalCase<"">>(false)
expectType<IsPascalCase<"HELLO.WORLD">>(false)
expectType<IsPascalCase<" ">>(false)
expectType<IsPascalCase<"1">>(false)
expectType<IsPascalCase<"1Hello">>(false)
expectType<IsPascalCase<"Hello-World">>(false)

//#region 🧪 string, any e never:
expectType<IsPascalCase<string>>(false)
expectType<IsPascalCase<any>>(false)
expectType<IsPascalCase<never>>(false)