import { readdirSync } from 'node:fs';
import utils from '../index.mjs';

const folders = readdirSync(config.ROOT_DIR, { withFileTypes: true })
.filter((entry) => entry.isDirectory() && entry.name.startsWith(config.CATEGORY_PREFIX))
.map((entry) => entry.name)
.sort();

console.log(utils.successMessage());

for (const folder of folders) {
  console.log(`✅ ${utils.pathStyle(`${folder}/`)}`);
}

