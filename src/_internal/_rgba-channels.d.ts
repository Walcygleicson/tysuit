import { Byte } from "../union"

/** @private Red color channel. */
export type R = Byte & {}
/** @private Green color channel. */
export type G = Byte & {}
/** @private Blue color channel. */
export type B = Byte & {}
/** @private Alpha (opacity) channel. */
export type A = (0 | 0.1 | 0.2 | 0.3 | 0.4 | 0.5 | 0.6 | 0.7 | 0.8 | 0.9 | 1) & {}