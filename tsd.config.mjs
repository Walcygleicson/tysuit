// # Configura e executa os testes por arquivo em modo --watch

import { tsdWatchConfig } from "./dev/index.mjs";

tsdWatchConfig({
    rootDir: "test-d", // Observa mudanças e executa o tsd.
    watchDir: "src", // Observa mudanças nos arquivos fonte
    file: ".test-d.ts", // Aquivos de testes
    logPlaceholder: {
        usage: "npm run t -- <file-name>",
        example: "npm run t -- array-exclude"
    }
})