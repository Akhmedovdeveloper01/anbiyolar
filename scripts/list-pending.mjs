// Tekshirilishi kerak bo'lgan joylarni chiqaradi: [Manba tekshirilishi kerak] belgilari
// va verified:false manbalar. Foydalanish: node scripts/list-pending.mjs [fayl.json ...]
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { DATA } from './quran.mjs';

const PH = '[Manba tekshirilishi kerak]';
let files = process.argv.slice(2);
if (!files.length) {
  files = ['index.json', 'intro.json'];
  for (const d of ['prophets', 'disputed']) if (existsSync(join(DATA, d)))
    files.push(...readdirSync(join(DATA, d)).filter((f) => f.endsWith('.json')).map((f) => `${d}/${f}`));
}
const short = (t) => (t.length > 90 ? t.slice(0, 87) + '…' : t);
for (const f of files) {
  if (!existsSync(join(DATA, f))) continue;
  const rows = [];
  const walk = (n, path) => {
    if (Array.isArray(n)) return n.forEach((x, i) => walk(x, `${path}[${i}]`));
    if (!n || typeof n !== 'object') return;
    if (typeof n.text === 'string' && n.text.includes(PH)) rows.push(['matn', path, short(n.text.replace(PH, '').trim())]);
    if (n.type && n.verified === false) {
      const what = n.type === 'hadith' ? `${n.collection} — ${n.ref ?? ''}` : n.ref ?? n.work;
      rows.push([`manba:${n.type}`, path, short(what.replace(PH, '').replace(/ — $/, ''))]);
    }
    if (Array.isArray(n.held_by) && n.held_by.includes(PH)) rows.push(['qarash egasi', path, short(n.position)]);
    if (n.authenticity?.by === PH) rows.push(['hadis bahosi', path, short(`${n.collection}${n.collection_other ? ' (' + n.collection_other + ')' : ''}`)]);
    for (const [k, v] of Object.entries(n)) walk(v, path ? `${path}.${k}` : k);
  };
  walk(JSON.parse(readFileSync(join(DATA, f), 'utf8')), '');
  if (!rows.length) continue;
  console.log(`\n## ${f} (${rows.length})\n`);
  console.log('| Tur | Maydon | Mazmun |\n|---|---|---|');
  for (const [t, p, m] of rows) console.log(`| ${t} | \`${p}\` | ${m.replace(/\|/g, '/')} |`);
}
