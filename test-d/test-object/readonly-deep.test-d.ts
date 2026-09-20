import { expectError } from 'tsd'
import type { ReadonlyDeep } from '../../src'

// expectError()

type T = {
    a: number,
    b?: number,
    c: [{ x: number, y: number[] }],
    d: { w: number, z: number, t: { dt: any[] } },
    e: Set<{set: number}>
};


const Obj: ReadonlyDeep<T> = {
    a: 0,
    b: undefined,
    c: [{ x: 0, y: [0] }],
    d: { w: 0, z: 0, t: { dt: [] } },
    e: new Set([{set: 1}])
}

//#region 🧪 Espera erro:
expectError(() => Obj.a = 1)
expectError(() => Obj.c[0].x = 1);
expectError(() => Obj.d.t.dt = []);
