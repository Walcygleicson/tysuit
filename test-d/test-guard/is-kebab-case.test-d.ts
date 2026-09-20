import {expectType} from 'tsd'
import type { IsKebabCase } from "../../src"

//#region 🧪 Verdadeiro:
expectType<IsKebabCase<"hello-world">>(true)
expectType<IsKebabCase<"hello-world-foo">>(true)
expectType<IsKebabCase<"hello-1">>(true)
expectType<IsKebabCase<"1-2">>(true)

//#region 🧪 Falso:
expectType<IsKebabCase<" - ">>(false)
expectType<IsKebabCase<"Hello-World">>(false)
expectType<IsKebabCase<"hello - world">>(false)
expectType<IsKebabCase<"hello- world">>(false)
expectType<IsKebabCase<"hello -world">>(false)
expectType<IsKebabCase<"hello world">>(false)
expectType<IsKebabCase<"Hello-world">>(false)
expectType<IsKebabCase<"hello--world">>(false)
expectType<IsKebabCase<"hello---world">>(false)
expectType<IsKebabCase<"hello-world---foo">>(false)
expectType<IsKebabCase<"hello-_world">>(false)
expectType<IsKebabCase<"-hello">>(false)
expectType<IsKebabCase<"hello-">>(false)
expectType<IsKebabCase<"">>(false)
expectType<IsKebabCase<" ">>(false)
expectType<IsKebabCase<" -">>(false)
expectType<IsKebabCase<" -">>(false)
expectType<IsKebabCase<"  -">>(false)
expectType<IsKebabCase<"  -  oi">>(false)
expectType<IsKebabCase<"hello-world_foo">>(false)
expectType<IsKebabCase<"hello-world-foo-bar.bee">>(false)
expectType<IsKebabCase<"--">>(false)

//#region 🧪 Genéricos:
expectType<IsKebabCase<string>>(false)
expectType<IsKebabCase<any>>(false)
expectType<IsKebabCase<never>>(false)



