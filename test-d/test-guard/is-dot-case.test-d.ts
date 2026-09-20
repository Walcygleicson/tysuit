import { expectType } from 'tsd';
import type { IsDotCase } from '../../src';

//#region 🧪 Verdadeiro:
expectType<IsDotCase<'hello.world'>>(true);
expectType<IsDotCase<'0.1'>>(true);

//#region 🧪 Falso:
expectType<IsDotCase<'hello.'>>(false);
expectType<IsDotCase<'hello'>>(false);
expectType<IsDotCase<'hello'>>(false);
expectType<IsDotCase<'HELLO.WORLD'>>(false);
expectType<IsDotCase<'Hello.World'>>(false);
expectType<IsDotCase<'hello-world'>>(false);
expectType<IsDotCase<''>>(false);
expectType<IsDotCase<' '>>(false);
expectType<IsDotCase<'.'>>(false);

//#region 🧪 string, any e never:
expectType<IsDotCase<string>>(false);
expectType<IsDotCase<any>>(false);
expectType<IsDotCase<never>>(false);