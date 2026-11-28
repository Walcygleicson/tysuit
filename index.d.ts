//#region number:
export type { Absolute } from "./src/absolute";
export type { Byte } from "./src/byte";
export type { Digit } from "./src/digit";
//#endregion

//____________________________________________________

//#region array
export type { ArrayLength, UnknownArray, ElementOf } from "./src/array-basics";
export type { ArrayHead } from "./src/array-head";
export type { ArrayTail } from "./src/array-tail";
export type { ArrayIndices } from "./src/array-indices";
export type { BuildTuple } from "./src/build-tuple";
export type { IncludesExactly } from "./src/includes-exactly";
//#endregion

//_____________________________________________________

//#region function:
export type { AnyFunction, AsyncFunction, AsyncReturnType } from "./src/function-basics";
//#endregion

//______________________________________________________

//#region guard:
export type { IsAny, IsNever } from "./src/guard-basics";
export type { IsEqual } from "./src/is-equal";
//#endregion

//_______________________________________________________

//#region union
export type { Difference } from "./src/difference";
export type { ExcludeExactly } from "./src/exclude-exactly";
//#endregion