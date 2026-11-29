export const T = null as unknown

/** `unknown promise` */
export const PROMISE = new Promise(() => {}),
  /** `unique symbol` */
  SYM = Symbol('unique-symbol')

export const 
    /** Valor genérico `symbol` */
    symbol = Symbol() as symbol,
    /** Valor genérico `number` */
    number = 0 as number,
    string = "" as string,
    boolean = true as boolean,
    bigint = 0n as bigint,
    any = null as any,
    unknown = null as unknown,
    never = null as never,
  void_ = undefined as void,
  regex = / / as RegExp