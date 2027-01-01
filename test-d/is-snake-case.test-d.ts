import { expectType } from 'tsd';
import { T } from './test-helpers';
import type { IsSnakeCase } from '../index';

// #region 🧪 Padrão:
// true:
expectType<true>(T as IsSnakeCase<'a_b'>);
expectType<true>(T as IsSnakeCase<'abcd'>);
expectType<true>(T as IsSnakeCase<'123'>);
expectType<true>(T as IsSnakeCase<'1_a'>);
expectType<true>(T as IsSnakeCase<'#_a'>);
expectType<true>(T as IsSnakeCase<'a_b_c_d'>);
expectType<true>(T as IsSnakeCase<'2_3'>);
expectType<true>(T as IsSnakeCase<'#_@'>);
expectType<true>(T as IsSnakeCase<'hello+_world'>); // como "+" não é um separador registrado, o tipo não o restringe
// false:
expectType<false>(T as IsSnakeCase<'A_B'>);
expectType<false>(T as IsSnakeCase<'a_B'>);
expectType<false>(T as IsSnakeCase<'_ab'>);
expectType<false>(T as IsSnakeCase<'ab_'>);
expectType<false>(T as IsSnakeCase<'a__b'>);
expectType<false>(T as IsSnakeCase<'a_ b'>);
expectType<false>(T as IsSnakeCase<'a-b_c'>);
expectType<false>(T as IsSnakeCase<''>);
expectType<false>(T as IsSnakeCase<' '>);
expectType<false>(T as IsSnakeCase<'_'>);
expectType<false>(T as IsSnakeCase<'a_b c'>);
expectType<false>(T as IsSnakeCase<'a_bcdeF'>);
expectType<false>(T as IsSnakeCase<' _ '>);
expectType<false>(T as IsSnakeCase<'_ '>);
expectType<false>(T as IsSnakeCase<' _'>);
expectType<false>(T as IsSnakeCase<'_'>);

// #region 🧪 Interpolação:
expectType<boolean>(T as IsSnakeCase<`a_${string}`>);
expectType<boolean>(T as IsSnakeCase<`${string}_a`>);
expectType<boolean>(T as IsSnakeCase<`${string}_${string}`>);
expectType<boolean>(T as IsSnakeCase<`a_${number | undefined}`>); // Produz `a_${number}` | "a_undefined"
expectType<boolean>(T as IsSnakeCase<`a${'_' | ' '}b`>); // Produz "a_b" | "a b"
expectType<boolean>(T as IsSnakeCase<`a${'-' | '_'}b`>);

// #region 🧪 Interpolação com 'any' e 'never':
expectType<boolean>(T as IsSnakeCase<`a_${any}`>);
expectType<never>(T as IsSnakeCase<`a_${never}`>);

// #region 🧪 União de strings:
expectType<true>(T as IsSnakeCase<'a_b' | 'c_d_e'>);
expectType<false>(T as IsSnakeCase<'a_b_' | 'A_b'>);
expectType<boolean>(T as IsSnakeCase<'a_b' | 'A_B'>);

// #region 🧪 Genérico 'string':
expectType<boolean>(T as IsSnakeCase<string>);

// #region 🧪 Caso de 'any':
expectType<boolean>(T as IsSnakeCase<any>);

// #region 🧪 Caso de 'never':
expectType<never>(T as IsSnakeCase<never>);

// #region 🧪 Espera erro:
//@ts-expect-error
type _1 = IsSnakeCase<unknown>;
