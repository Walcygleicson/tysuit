
import { execSync } from "node:child_process";

const category = process.argv[2];
const filesFlag = category ? `--files "test-d/${category}/*.test-d.ts"` : "";

try {
  execSync(`npx tsd ${filesFlag}`.trim(), { stdio: "inherit" });
  console.log(
    `\x1b[42;1m PASS \x1b[0m All the \x1b[2m ./${category}\x1b[0m tests passed. 👍`,
  );
} catch {}
