import { expectType, expectAssignable} from 'tsd'
import { T } from './test-helpers'
import type { Zero } from '../index'


//#region 🧪 Valid:
expectType<0 | 0n>(T as Zero)
expectAssignable<Zero>(0)
expectAssignable<Zero>(0n)

//#region 🧪 Espera erro:
//@ts-expect-error
const _1: Zero = 1
//@ts-expect-error
const _2: Zero = -1
//@ts-expect-error
const _3: Zero = 0 as number
//@ts-expect-error
const _4: Zero = 0n as bigint
//@ts-expect-error
const _5: Zero = 1n
