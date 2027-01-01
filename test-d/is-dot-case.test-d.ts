import { expectType } from 'tsd';
import { T } from './test-helpers';
import type { IsDotCase } from '../index';

// #region 🧪 Padrão:
// true:
expectType<true>(T as IsDotCase<'a.b'>);
expectType<true>(T as IsDotCase<'abcd'>);
expectType<true>(T as IsDotCase<'123'>);
expectType<true>(T as IsDotCase<'1.a'>);
expectType<true>(T as IsDotCase<'#.a'>);
expectType<true>(T as IsDotCase<'a.b.c.d'>);
expectType<true>(T as IsDotCase<'2.3'>);
expectType<true>(T as IsDotCase<'#.@'>);
expectType<true>(T as IsDotCase<'hello+.world'>); // como "+" não é um separador registrado, o tipo não o restringe
// false:
expectType<false>(T as IsDotCase<'A.B'>);
expectType<false>(T as IsDotCase<'a.B'>);
expectType<false>(T as IsDotCase<'.ab'>);
expectType<false>(T as IsDotCase<'ab.'>);
expectType<false>(T as IsDotCase<'a..b'>);
expectType<false>(T as IsDotCase<'a. b'>);
expectType<false>(T as IsDotCase<'a-b.c'>);
expectType<false>(T as IsDotCase<''>);
expectType<false>(T as IsDotCase<' '>);
expectType<false>(T as IsDotCase<'.'>);
expectType<false>(T as IsDotCase<'a.b c'>);
expectType<false>(T as IsDotCase<'a.bcdeF'>);
expectType<false>(T as IsDotCase<' . '>);
expectType<false>(T as IsDotCase<'. '>);
expectType<false>(T as IsDotCase<' .'>);
expectType<false>(T as IsDotCase<'.'>);

// #region 🧪 Interpolação:
expectType<boolean>(T as IsDotCase<`a.${string}`>);
expectType<boolean>(T as IsDotCase<`${string}.a`>);
expectType<boolean>(T as IsDotCase<`${string}.${string}`>);
expectType<boolean>(T as IsDotCase<`a.${number | undefined}`>); // Produz `a.${number}` | "a.undefined"
expectType<boolean>(T as IsDotCase<`a${'.' | ' '}b`>); // Produz "a.b" | "a b"
expectType<boolean>(T as IsDotCase<`a${'-' | '.'}b`>);

// #region 🧪 Interpolação com 'any' e 'never':
expectType<boolean>(T as IsDotCase<`a.${any}`>);
expectType<never>(T as IsDotCase<`a.${never}`>);

// #region 🧪 União de strings:
expectType<true>(T as IsDotCase<'a.b' | 'c.d.e'>);
expectType<false>(T as IsDotCase<'a.b.' | 'A.b'>);
expectType<boolean>(T as IsDotCase<'a.b' | 'A.B'>);

// #region 🧪 Genérico 'string':
expectType<boolean>(T as IsDotCase<string>);

// #region 🧪 Caso de 'any':
expectType<boolean>(T as IsDotCase<any>);

// #region 🧪 Caso de 'never':
expectType<never>(T as IsDotCase<never>);

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = IsDotCase<unknown>;
