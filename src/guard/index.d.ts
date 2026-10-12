// #region generic
export type { IsEqual } from './is-equal';
export type { IsAny } from "./is-any";
export type { IsNever } from "./is-never";
export type { IsUnion } from "./is-union";

// #region number
export type { IsNegative } from './is-negative';
export type { IsGreaterThan } from "./is-greater-than";
export type { IsNumberLiteral } from "./is-number-literal";
export type { IsInteger } from "./is-integer";
export type { IsFloat } from "./is-float";

// #region object
export type { IsOptionalKey } from "./is-optional-key";
export type { IsReadonlyKey } from "./is-readonly-key";

// #region array
export type { IsTuple } from './is-tuple';
export type { Includes } from './includes';
export type { IsReadonlyArray } from "./is-readonly-array";

// #region string
export type { IsCamelCase } from "./is-camel-case";
export type { IsPascalCase } from "./is-pascal-case";
export type { IsSnakeCase } from "./is-snake-case";
export type { IsDotCase } from "./is-dot-case";
export type { IsKebabCase } from "./is-kebab-case";
export type { IsUppercase } from './is-uppercase';
export type { IsLowercase } from "./is-lowercase";
export type { IsStringLiteral } from "./is-string-literal";
export type { IsDigit } from "./is-digit";
export type { IsRGBString } from "./is-rgb-string";