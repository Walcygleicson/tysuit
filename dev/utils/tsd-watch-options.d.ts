export type TsdWatchOptions = {
    /** Pasta raiz dos arquivos de teste. */
    rootDir: "test-d" | "test" | AnyString,
    /** Extensão do arquivo de teste a ser executado. */
    file: ".test-d.ts" | ".ts" | ".test.ts",
    /** Pasta raiz dos arquivos de origem. */
    watchDir: "src" | AnyString
    /** Opções de saída do terminal. */
    logPlaceholder: {
        usage: `npm run t -- <${string}>`,
        example: `npm run t -- ${string}`

    }
}

type AnyString = (string & {})