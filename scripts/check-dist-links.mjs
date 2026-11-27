// Token metadata is written by strangers: only https, own files and own pages may be linked.
// Fails the build if any page in dist/ has a javascript:, data:, vbscript: or image_data href.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const dir = process.argv[2] ?? 'dist';
const unsafe = /href="(javascript:|data:|vbscript:|image_data)/i;
const bad = [];

for (const entry of await readdir(dir, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
  const file = join(entry.parentPath, entry.name);
  if (unsafe.test(await readFile(file, 'utf8'))) bad.push(file);
}

if (bad.length) {
  console.error(`unsafe href in ${dir}:\n${bad.join('\n')}`);
  process.exit(1);
}
console.log(`no unsafe links in ${dir}`);
