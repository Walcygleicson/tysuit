import { expectType } from 'tsd';
import { T } from './test-helpers';
import type { IsScreamingSnakeCase } from '../index';

// #region 🧪 Padrão:
// true:
expectType<true>(T as IsScreamingSnakeCase<'A_B'>);
expectType<true>(T as IsScreamingSnakeCase<'ABCD'>);
expectType<true>(T as IsScreamingSnakeCase<'123'>);
expectType<true>(T as IsScreamingSnakeCase<'1_A'>);
expectType<true>(T as IsScreamingSnakeCase<'#_A'>);
expectType<true>(T as IsScreamingSnakeCase<'A_B_C_D'>);
expectType<true>(T as IsScreamingSnakeCase<'2_3'>);
expectType<true>(T as IsScreamingSnakeCase<'#_@'>);
expectType<true>(T as IsScreamingSnakeCase<'HELLO+_WORLD'>); // como "+" não é um separador registrado, o tipo não o restringe
// false:
expectType<false>(T as IsScreamingSnakeCase<'A.B'>);
expectType<false>(T as IsScreamingSnakeCase<'a_B'>);
expectType<false>(T as IsScreamingSnakeCase<'_AB'>);
expectType<false>(T as IsScreamingSnakeCase<'AB_'>);
expectType<false>(T as IsScreamingSnakeCase<'A__B'>);
expectType<false>(T as IsScreamingSnakeCase<'A_ B'>);
expectType<false>(T as IsScreamingSnakeCase<'A-B_C'>);
expectType<false>(T as IsScreamingSnakeCase<''>);
expectType<false>(T as IsScreamingSnakeCase<' '>);
expectType<false>(T as IsScreamingSnakeCase<'_'>);
expectType<false>(T as IsScreamingSnakeCase<'A_B C'>);
expectType<false>(T as IsScreamingSnakeCase<'a_bcdeF'>);
expectType<false>(T as IsScreamingSnakeCase<' _ '>);
expectType<false>(T as IsScreamingSnakeCase<'_ '>);
expectType<false>(T as IsScreamingSnakeCase<' _'>);
expectType<false>(T as IsScreamingSnakeCase<'_'>);

// #region 🧪 Interpolação:
expectType<boolean>(T as IsScreamingSnakeCase<`A_${string}`>);
expectType<boolean>(T as IsScreamingSnakeCase<`${string}_A`>);
expectType<boolean>(T as IsScreamingSnakeCase<`${string}_${string}`>);
expectType<boolean>(T as IsScreamingSnakeCase<`A_${number | undefined}`>); // Produz `A_${number}` | "A_undefined"
expectType<boolean>(T as IsScreamingSnakeCase<`A${'_' | ' '}B`>); // Produz "A_B" | "A B"
expectType<boolean>(T as IsScreamingSnakeCase<`A${'-' | '_'}B`>);

// #region 🧪 Interpolação com 'any' e 'never':
expectType<boolean>(T as IsScreamingSnakeCase<`A_${any}`>);
expectType<never>(T as IsScreamingSnakeCase<`A_${never}`>);

// #region 🧪 União de strings:
expectType<true>(T as IsScreamingSnakeCase<'A_B' | 'C_D_E'>);
expectType<false>(T as IsScreamingSnakeCase<'A_B_' | 'A_b'>);
expectType<boolean>(T as IsScreamingSnakeCase<'A_B' | 'A.B'>);

// #region 🧪 Genérico 'string':
expectType<boolean>(T as IsScreamingSnakeCase<string>);

// #region 🧪 Caso de 'any':
expectType<boolean>(T as IsScreamingSnakeCase<any>);

// #region 🧪 Caso de 'never':
expectType<never>(T as IsScreamingSnakeCase<never>);

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = IsScreamingSnakeCase<unknown>;
