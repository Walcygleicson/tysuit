import { expectAssignable } from 'tsd'
import type { OmitParameters } from '../../src'

// expectAssignable<OmitParameters<>>()

const string = "" as string
const number = 0 as number
const boolean = true as boolean
const never = undefined as never

type F = (a: string, b: boolean, c?: number[]) => any
type FNP = () => any
type FRP = (a: string, ...b: number[]) => any

// 🧪 Parametro unico:
expectAssignable<OmitParameters<F, 0>>([boolean, [number]])
expectAssignable<OmitParameters<F, 1>>([string, [number]])
expectAssignable<OmitParameters<F, 2>>([string, boolean])
expectAssignable<OmitParameters<FNP, 0>>([]) // Função sem parametros


// 🧪 Múltiplos parametros:
expectAssignable<OmitParameters<F, [0, 1]>>([[number]])
expectAssignable<OmitParameters<F, [1, 2]>>([string])
expectAssignable<OmitParameters<F, [0, 2]>>([boolean])
expectAssignable<OmitParameters<F, [2]>>([string, boolean])
expectAssignable<OmitParameters<F, [0, 1, 2]>>([]) // Todos os parametros excluidos
expectAssignable<OmitParameters<FNP, [0, 1]>>([]) // Função sem parametros

// 🧪 Indice fora de alcance. Não exclui nada:
expectAssignable<OmitParameters<F, 10>>([string, boolean, [number]])
expectAssignable<OmitParameters<F, [0, 10]>>([boolean, [number]]) // Exclui apenas o indice 0, indice 10 não existe

// 🧪 Tipos genéricos e any e never:
expectAssignable<OmitParameters<any, 0>>(never)
expectAssignable<OmitParameters<never, 0>>(never)
expectAssignable<OmitParameters<F, number>>([])
expectAssignable<OmitParameters<F, [2, number, number]>>([])

//🧪 Com parametro ...rest:
expectAssignable<OmitParameters<FRP, 0>>([number])
expectAssignable<OmitParameters<FRP, 1>>([string] as string[]) // ⚠️ Corrigir, deve remover toda a assinatura rest