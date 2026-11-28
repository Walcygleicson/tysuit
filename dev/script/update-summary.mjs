#!/usr/bin/env node
// Gera a seção "Summary" do README.md a partir dos exports do index.d.ts.
// Uso: node scripts/update-summary.mjs [raiz-do-projeto]
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(
  process.argv[2] ?? resolve(dirname(fileURLToPath(import.meta.url)), '../../'),
);
const INDEX = resolve(ROOT, 'index.d.ts');
const README = resolve(ROOT, 'README.md');
const SECTION = /^#{1,6}[ \t]*Sum{1,2}ary[ \t]*#*[ \t]*$/i; // aceita "Summary" e "Sumary"

const formatLine = (name, description) =>
  description ? `- \`${name}\` - ${description}` : `- \`${name}\``;

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const byName = (a, b) =>
  a.localeCompare(b, 'en', { sensitivity: 'base' }) ||
  (a < b ? -1 : a > b ? 1 : 0);

/** Troca os comentários por espaços (preserva posições e quebras de linha) e devolve a lista deles. */
function scan(src) {
  const comments = [];
  let masked = '';
  for (let i = 0; i < src.length; ) {
    const c = src[i];
    const n = src[i + 1];
    if (c === '/' && (n === '/' || n === '*')) {
      const close = n === '/' ? src.indexOf('\n', i) : src.indexOf('*/', i + 2);
      const end = close === -1 ? src.length : n === '/' ? close : close + 2;
      comments.push({ start: i, end, text: src.slice(i, end) });
      masked += src.slice(i, end).replace(/[^\r\n]/g, ' ');
      i = end;
    } else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < src.length && src[j] !== c) j += src[j] === '\\' ? 2 : 1;
      masked += src.slice(i, j + 1);
      i = j + 1;
    } else {
      masked += c;
      i++;
    }
  }
  return { masked, comments };
}

/** `export type { A, B as C } from "./x"` e `export { type A } from "./x"` (inclusive multilinha). */
function parseReExports(masked) {
  const out = [];
  for (const m of masked.matchAll(
    /\bexport\s+(?:type\s+)?\{([^}]*)\}\s*from\s*(["'])(.+?)\2/g,
  )) {
    for (const raw of m[1].split(',')) {
      const spec = raw.trim().replace(/^type\s+/, '');
      if (!spec) continue;
      const [local, exported = local] = spec
        .split(/\s+as\s+/)
        .map((s) => s.trim());
      out.push({ exported, local, from: m[3] });
    }
  }
  return out;
}

function resolveModule(fromFile, spec) {
  if (!spec.startsWith('.')) return null;
  const base = resolve(dirname(fromFile), spec);
  const bare = base.replace(/\.[cm]?js$/, '');
  const candidates = [
    base,
    `${bare}.ts`,
    `${bare}.d.ts`,
    `${base}.ts`,
    `${base}.d.ts`,
    `${base}/index.ts`,
    `${base}/index.d.ts`,
  ];
  return candidates.find((p) => existsSync(p) && statSync(p).isFile()) ?? null;
}

/** Procura a declaração de `name` em `file` (seguindo re-exports) e devolve o JSDoc dela. */
function findDoc(file, name, seen = new Set()) {
  if (seen.has(`${file}::${name}`)) return null;
  seen.add(`${file}::${name}`);

  const { masked, comments } = scan(readFileSync(file, 'utf8'));
  const decl = new RegExp(
    `^[ \\t]*(?:export\\s+)?(?:declare\\s+)?(?:type|interface)\\s+${escapeRe(name)}(?![\\w$])`,
    'm',
  ).exec(masked);

  if (decl) {
    // O JSDoc é o último /** ... */ antes da declaração, separado dela só por espaço/comentários.
    for (const c of comments.filter((c) => c.end <= decl.index).reverse()) {
      if (masked.slice(c.end, decl.index).trim()) break;
      if (c.text.startsWith('/**')) return { doc: c.text };
    }
    return { doc: null };
  }

  for (const r of parseReExports(masked)) {
    const next = r.exported === name ? resolveModule(file, r.from) : null;
    if (next) return findDoc(next, r.local, seen);
  }
  return null;
}

/** Primeiro parágrafo do JSDoc (até a primeira linha vazia ou tag `@`). */
function shortDescription(jsdoc) {
  const paragraph = [];
  const lines = jsdoc
    .replace(/^\/\*\*+/, '')
    .replace(/\*+\/$/, '')
    .split(/\r?\n/);
  for (const line of lines) {
    const text = line.replace(/^\s*\*? ?/, '').trim();
    if (!paragraph.length && !text) continue;
    if (!text || text.startsWith('@')) break;
    paragraph.push(text);
  }
  return paragraph
    .join(' ')
    .replace(
      /\{@(?:link|linkcode|linkplain)\s+([^}|\s]+)(?:[\s|]+([^}]*))?\}/g,
      (_, target, label) => label?.trim() || target,
    );
}

/** Troca só o corpo da seção Summary; o resto do arquivo permanece byte a byte igual. */
function replaceSummary(readme, items) {
  const eol = readme.includes('\r\n') ? '\r\n' : '\n';
  const parts = readme.split(/(?<=\n)/);
  let start = -1;
  let level = 0;
  let end = parts.length;
  let fence = null;

  for (let i = 0; i < parts.length; i++) {
    const line = parts[i].replace(/\r?\n$/, '');
    const f = /^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (f) {
      if (!fence) fence = f[0];
      else if (f[0] === fence) fence = null;
      continue;
    }
    if (fence) continue;
    if (start === -1) {
      if (SECTION.test(line)) [start, level] = [i, /^#+/.exec(line)[0].length];
    } else if (
      /^#{1,6}[ \t]*\S/.test(line) &&
      /^#+/.exec(line)[0].length <= level
    ) {
      end = i;
      break;
    }
  }
  if (start === -1)
    throw new Error("Seção 'Summary' não encontrada no README.md.");

  const heading = parts[start].endsWith('\n')
    ? parts[start]
    : parts[start] + eol;
  const body =
    eol + items.map((l) => l + eol).join('') + (end < parts.length ? eol : '');
  return [...parts.slice(0, start), heading, body, ...parts.slice(end)].join(
    '',
  );
}

function main() {
  for (const file of [INDEX, README]) {
    if (!existsSync(file)) throw new Error(`Arquivo não encontrado: ${file}`);
  }
  const { masked } = scan(readFileSync(INDEX, 'utf8'));
  const warnings = [];
  if (/\bexport\s*\*/.test(masked))
    warnings.push('`export *` não é suportado e foi ignorado.');

  const exported = new Map();
  for (const e of parseReExports(masked))
    if (!exported.has(e.exported)) exported.set(e.exported, e);

  const items = [...exported.keys()].sort(byName).map((name) => {
    const { local, from } = exported.get(name);
    const file = resolveModule(INDEX, from);
    const found = file && findDoc(file, local);
    if (!found) warnings.push(`${name}: declaração não encontrada (${from}).`);
    else if (!found.doc) warnings.push(`${name}: sem JSDoc.`);
    const description = found?.doc ? shortDescription(found.doc) : '';
    if (found?.doc && !description)
      warnings.push(`${name}: JSDoc sem descrição.`);
    return formatLine(name, description);
  });

  const current = readFileSync(README, 'utf8');
  const updated = replaceSummary(current, items);
  if (updated !== current) writeFileSync(README, updated);

  console.log(
    `${items.length} utilitários • ${relative(process.cwd(), README) || 'README.md'} ${updated === current ? 'já estava atualizado' : 'atualizado'}`,
  );
  for (const w of warnings) console.warn(`⚠️  ${w}`);
}

try {
  main();
} catch (err) {
  console.error(`❌ ${err.message}`);
  process.exitCode = 1;
}
