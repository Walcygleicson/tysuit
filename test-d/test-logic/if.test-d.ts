import { expectType } from "tsd"
import type { If } from "../../src"

// expectType<If< ,"verdadeiro", "falso">>()

expectType<If<true, "verdadeiro", "falso">>("verdadeiro")

expectType<If<false, 'verdadeiro', 'falso'>>('falso')
expectType<If<boolean, "verdadeiro", "falso">>("falso")
expectType<If<any, "verdadeiro", "falso">>("falso")
expectType<If<never, "verdadeiro", "falso">>("falso")
