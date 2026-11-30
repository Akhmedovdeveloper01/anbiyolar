// Barcha {type:"quran"} manbalarni topib, oyat mavjudligini tekshiradi va arabcha matnni chiqaradi
// (inson ko'zi bilan mazmunini solishtirish uchun). --quiet: faqat xatolar.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { DATA, ayahRange } from './quran.mjs';

const quiet = process.argv.includes('--quiet');
const files = ['index.json', 'intro.json', 'regions.json', 'lineage.json'];
for (const d of ['prophets', 'disputed']) if (existsSync(join(DATA, d)))
  files.push(...readdirSync(join(DATA, d)).filter((f) => f.endsWith('.json')).map((f) => `${d}/${f}`));

let bad = 0;
const walk = (node, file) => {
  if (Array.isArray(node)) return node.forEach((n) => walk(n, file));
  if (!node || typeof node !== 'object') return;
  if (node.type === 'quran' && Number.isInteger(node.surah)) {
    try {
      const r = ayahRange(node.surah, node.ayah_from, node.ayah_to);
      if (!quiet) console.log(`${file}  ${node.ref}  [${node.verified ? 'verified' : 'UNVERIFIED'}]\n   ${r.map((x) => x.text).join(' ۝ ')}\n`);
    } catch (e) { bad++; console.error(`✗ ${file}: ${node.ref}: ${e.message}`); }
  }
  Object.values(node).forEach((v) => walk(v, file));
};
for (const f of files) if (existsSync(join(DATA, f))) walk(JSON.parse(readFileSync(join(DATA, f), 'utf8')), f);
process.exit(bad ? 1 : 0);
