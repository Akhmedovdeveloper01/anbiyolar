// "ayat" bloklaridagi arabcha matnni Tanzil faylidan to'ldiradi (qo'lda yozish taqiqlangan).
// Oraliq oyatlar " ۝N " belgisi bilan ajratiladi. Mavjud matn Tanzil bilan mos kelmasa xato beradi.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { DATA, ayahRange } from './quran.mjs';

const toArabicDigits = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
const force = process.argv.includes('--force'); // mavjud matnni ham qayta yozish
let filled = 0, mismatches = 0;

for (const dir of ['prophets', 'disputed']) {
  if (!existsSync(join(DATA, dir))) continue;
  for (const f of readdirSync(join(DATA, dir)).filter((f) => f.endsWith('.json'))) {
    const path = join(DATA, dir, f);
    const doc = JSON.parse(readFileSync(path, 'utf8'));
    const list = doc.sections?.ayat ?? doc.ayat ?? [];
    let changed = false;
    for (const a of list) {
      const text = ayahRange(a.surah, a.ayah_from, a.ayah_to)
        .map((x) => `${x.text} ۝${toArabicDigits(x.ayah)}`).join(' ');
      if (force || a.arabic == null || a.arabic_source === 'pending') {
        if (a.arabic !== text) changed = true;
        a.arabic = text; a.arabic_source = 'tanzil-uthmani'; filled++;
      } else if (a.arabic !== text) {
        console.error(`✗ ${dir}/${f} ${a.surah}:${a.ayah_from}: matn Tanzil bilan mos emas`); mismatches++;
      }
    }
    if (changed) writeFileSync(path, JSON.stringify(doc, null, 2) + '\n');
  }
}
console.log(`${filled} ta oyat to'ldirildi${mismatches ? `, ${mismatches} ta nomuvofiqlik` : ''}`);
process.exit(mismatches ? 1 : 0);
