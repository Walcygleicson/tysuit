import {expectType, expectNotType} from 'tsd'
import type { Whitespace } from "../../src"

//#region 🧪 Compila sem erros:
expectType<Whitespace>(" ")
expectType<Whitespace>('\f')
expectType<Whitespace>('\n')
expectType<Whitespace>('\u000b')
expectType<Whitespace>(' ')

expectNotType<Whitespace>("a")
expectNotType<Whitespace>(" a ")
