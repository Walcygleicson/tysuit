import type { Byte } from "../union";

/** @private red. */
type R = Byte & {}
/** @private green. */
type G = Byte & {}
/** @private blue. */
type B = Byte & {}

/**
 * Representa uma cor `RGB` em uma tupla de 3 posições fixas `[R, G, B]`. Cada canal de cor aceita receber um valor numérico de 0 a 255.
 * 
 * ---
 * @category *`pattern > array`*
 * 
 * @example
 * import type { RGBTuple } from "tybox";
 * 
 * const a: RGBTuple = [218, 165, 32] // ✅ Amarelo mostarda.
 * 
 * const b: RGBTuple = [0, 234, 299] //❌ O tipo '299' não pode ser atribuído ao tipo 'B'. ts(2322)
 * 
 * const c: RGBTuple = [255, 255, 0, 22] //❌ ...A origem tem 4 elementos, mas o destino permite somente 3. ts(2322)
 */
export type RGBTuple = readonly [R, G, B]