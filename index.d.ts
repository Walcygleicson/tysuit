//#region number:
export type { Zero, Infinity, NegativeInfinity, PositiveInfinity } from "./src/number-basics";
export type { Absolute } from "./src/absolute";
export type { Byte } from "./src/byte";
export type { Digit } from "./src/digit";
//#endregion

//___________________________________________________

//#region string
export type { Whitespace } from "./src/whitespace";
export type { IsLowercase } from "./src/is-lowercase";
export type { IsUppercase } from "./src/is-uppercase";
//#endregion

//____________________________________________________

//#region array
export type { ArrayLength, UnknownArray, NonEmptyArray} from "./src/array-basics";
export type { ArrayHead } from "./src/array-head";
export type { ArrayTail } from "./src/array-tail";
export type { ArrayIndices } from "./src/array-indices";
export type { BuildTuple } from "./src/build-tuple";
export type { IncludesExactly } from "./src/includes-exactly";
export type { IsReadonlyArray } from "./src/is-readonly-array";
export type { TypedArray } from "./src/typed-array";
//#endregion

//____________________________________________________

//#region object
export type { Widen } from "./src/widen";
export type { WidenDeep } from "./src/widen-deep";
export type { ValueOf } from "./src/value-of";
export type { PrefixedRecord } from "./src/prefixed-record";
export type { SuffixedRecord } from "./src/suffixed-record";
export type { NonEmpty } from "./src/non-empty";
export type { Mutable } from "./src/mutable";
export type { OmitOptional } from "./src/omit-optional";
//#endregion

//_____________________________________________________

//#region function:
export type { AnyFunction, AsyncFunction, AsyncReturnType } from "./src/function-basics";
export type { FirstParameter } from "./src/first-parameter";
//#endregion

//______________________________________________________

//#region guard:
export type { IsAny, IsNever } from "./src/guard-basics";
export type { IsEqual } from "./src/is-equal";
export type { HasOptional } from "./src/has-optional";
//#endregion

//_______________________________________________________

//#region union
export type { Difference } from "./src/difference";
export type { ExcludeExactly } from "./src/exclude-exactly";
export type { NonRecursive } from "./src/non-recursive";
export type { IsExactMember } from "./src/is-exact-member";
//#endregion

//_________________________________________________________
//#region universal
export type { LiteralToPrimitive } from "./src/literal-to-primitive";
//#endregion