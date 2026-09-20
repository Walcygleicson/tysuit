import { expectType } from 'tsd'
import type {IsAny} from '../../src'

// expectType<IsAny<>>()

// 🧪 True:
expectType<IsAny<any>>(true)

// 🧪 False:
expectType<IsAny<any[]>>(false)
expectType<IsAny<never>>(false)
expectType<IsAny<{}>>(false)
expectType<IsAny<object>>(false)
expectType<IsAny<undefined>>(false)
expectType<IsAny<unknown>>(false)
expectType<IsAny<number>>(false)
expectType<IsAny<string>>(false)


// 🧪 União e interseção:
expectType<IsAny<(number & any)>>(true) // Colapsa para any
expectType<IsAny<(number | any)>>(true) // Pode ser any