// Hadis matnini ochiq to'plamdan ko'rsatadi (tekshiruvchilar uchun):
//   node scripts/hadith-show.mjs Buxoriy 3340
// Birinchi ishga tushishda tegishli to'plam .cache/hadith-api/ ga yuklab olinadi (jsDelivr, fawazahmed0/hadith-api@1).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const ED = { Buxoriy: 'eng-bukhari', Muslim: 'eng-muslim', 'Abu Dovud': 'eng-abudawud', Termiziy: 'eng-tirmidhi', Nasoiy: 'eng-nasai', 'Ibn Moja': 'eng-ibnmajah' };
const [coll, n] = [process.argv.slice(2, -1).join(' '), Number(process.argv.at(-1))];
if (!ED[coll] || !n) { console.error(`Foydalanish: node scripts/hadith-show.mjs <${Object.keys(ED).join('|')}> <raqam>`); process.exit(1); }
const dir = new URL('../.cache/hadith-api/', import.meta.url); mkdirSync(dir, { recursive: true });
const file = new URL(`${ED[coll]}.json`, dir);
if (!existsSync(file)) {
  const res = await fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${ED[coll]}.json`);
  if (!res.ok) throw new Error(`Yuklab bo'lmadi: ${res.status}`);
  writeFileSync(file, await res.text());
}
const { hadiths } = JSON.parse(readFileSync(file, 'utf8'));
// Muslim uchun Abdulboqiy raqami — arabicnumber ning butun qismi
const hits = hadiths.filter((h) => (coll === 'Muslim' ? h.arabicnumber && Math.floor(Number(h.arabicnumber)) === n : h.hadithnumber === n));
if (!hits.length) { console.log('Topilmadi'); process.exit(1); }
for (const h of hits) console.log(`#${h.hadithnumber} (arab: ${h.arabicnumber})`, h.grades?.length ? JSON.stringify(h.grades) : '', '\n', h.text, '\n');
