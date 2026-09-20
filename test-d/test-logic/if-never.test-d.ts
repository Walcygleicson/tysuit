import {expectType} from 'tsd'
import type { IfNever } from "../../src"

type IsNever = "is-never"
type NotNever = "not-never"

//#region 🧪 Verdadeiro:
expectType<IfNever<never, IsNever, NotNever>>("is-never")
expectType<IfNever<any & never, IsNever, NotNever>>('is-never'); // Interseção colapsa para never

//#region 🧪 Falso:
expectType<IfNever<any, IsNever, NotNever>>("not-never")
expectType<IfNever<any | never, IsNever, NotNever>>("not-never")