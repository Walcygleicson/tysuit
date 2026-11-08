//#region Function
export type { AnyFunction } from "./any-function";
export type { AsyncFunction } from "./async-function";

//#region  Array
export type { RGBTuple } from "./rgb-tuple";
export type { RGBATuple } from "./rgba-tuple";
export type { NonEmptyArray } from "./non-empty-array";

//#region Number
export type { Zero } from "./zero";
export type { Infinity, NegativeInfinity, PositiveInfinity } from "./infinity";
export type { Integer } from "./integer";
export type { DigitRange } from "./digit-range";

//#region String
export type { NumericString } from "./numeric-string"
export type { Digit } from "./digit";
export type { Whitespace } from "./whitespace";
export type { RGBString } from "./rgb-string";

//#region Object:
export type { NonEmptyObject } from "./non-empty-object";
export type { JSONArray, JSONObject, JSONPrimitive, JSONValue } from "./json";