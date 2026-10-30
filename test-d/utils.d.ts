type IsEqual<X, Y> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2
    ? true
    : false;

type ReadonlyKeyOf<T> = T extends unknown? ({
      [K in keyof T]-?: IsEqual<
        { [P in K]: T[K] },
        { -readonly [P in K]: T[K] }
      > extends true
        ? never
        : K;
}[keyof T]) : never
    

export declare namespace Expect {
    /**
     * Espera que **`K`** seja uma chave `readonly` de **`T`**.
     */
    type ReadonlyKey<T, K extends ReadonlyKeyOf<T>> = K
}