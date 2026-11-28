// 📝 Watch de testes tsd para um único utilitário.
// Uso: npm run t -- <file-name> [--all]

import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { utils } from './utils.mjs';

/**
 * Executa os testes em modo `--watch` sob as configurações aplicadas aqui.
 * 
 * @param {import('./tsd-watch-options').TsdWatchOptions} options As configurações de teste.
 */
export async function tsdWatchConfig(options = {}) {
  /** O script que chama  tsdWatchConfig (tsd.config.mjs - raiz do projeto)*/
  const ENTRY = process.argv[1];
  const args = process.argv.slice(2);

  const toPosix = (p) => p.split(path.sep).join('/');
  const normalize = (p) => path.resolve(p).replace(/\\/g, '/').toLowerCase();
  const baseName = (file) => path.basename(file, options.file);

  // Todos os arquivos de teste (caminhos relativos a test.ROOT_DIR).
  const listTests = () =>
    readdirSync(options.rootDir, { recursive: true }).filter((f) =>
      f.endsWith(options.file),
    );

  // ─────────────────────────── Modo runner ───────────────────────────
  // Executado pelo `node --watch` a cada alteração: roda o tsd uma vez e termina.
  if (args[0] === '--run') {
    const [, testFile, ...flags] = args;
    const showAll = flags.includes('--all');

    const tsdModule = createRequire(import.meta.url)('tsd');
    const tsd = tsdModule.default ?? tsdModule;
    const { formatter } = tsdModule;

    await sleep(200);

    try {
      // O tsd checa o programa inteiro (o teste + tudo que ele importa), então filtrar pelo arquivo selecionado.
      const all = await tsd({ cwd: process.cwd(), testFiles: [testFile] });
      const target = normalize(testFile);
      const own = showAll
        ? all
        : all.filter((d) => normalize(d.fileName) === target);
      const hidden = all.length - own.length;

      if (own.length) {
        console.log(formatter(own));
        process.exitCode = 1;
      } else {
        console.log(utils.successMessage(baseName(testFile)));
      }

      if (hidden) {
        console.log(
          `\x1b[2m+${hidden} diagnostic(s) in other files hidden (use --all to show)\x1b[0m`,
        );
      }
    } catch (error) {
      console.error(`\x1b[41;1m ERROR \x1b[0m ${error.message}`);
      process.exitCode = 1;
    }
  }
  // ─────────────────────────── Modo watcher ───────────────────────────
  else {
    const raw = args.find((a) => !a.startsWith('--'));
    const flags = args.filter((a) => a.startsWith('--'));

    if (!raw) {
      console.error(`Usage: ${utils.pathStyle(options.logPlaceholder.usage)}`);
      console.error(
        `Example: ${utils.pathStyle(options.logPlaceholder.example)}`,
      );
      process.exit(1);
    }

    const name = raw.endsWith(options.file)
      ? raw.slice(0, -options.file.length)
      : raw;
    const tests = listTests();
    const matches = tests.filter((f) => baseName(f) === name);

    if (matches.length !== 1) {
      console.error(
        matches.length
          ? `❌ Ambiguous name ${utils.pathStyle(name)}: ${matches.map(toPosix).join(', ')}`
          : `❌ Not found: ${utils.pathStyle(name)}`,
      );

      const similar = tests.map(baseName).filter((n) => n.includes(name));
      if (!matches.length && similar.length) {
        console.error(
          `Did you mean: ${similar.map((n) => utils.pathStyle(n)).join(', ')} ?`,
        );
      }
      process.exit(1);
    }

    const testFile = toPosix(path.join(options.rootDir, matches[0]));

    const child = spawn(
      process.execPath,
      [
        '--watch',
        `--watch-path=./${options.watchDir}`,
        `--watch-path=${testFile}`,
        ENTRY,
        '--run',
        testFile,
        ...flags,
      ],
      { stdio: 'inherit' },
    );

    child.on('exit', (code) => process.exit(code ?? 0));
  }
}
