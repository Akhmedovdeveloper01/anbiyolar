// Tanzil Usmoniy matnini o'qish uchun yordamchi. Matn o'zgartirilmaydi:
// faqat sura 1 va 9 dan boshqa suralarning 1-oyatiga Tanzil qo'shib qo'ygan basmala ajratiladi.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DATA = join(dirname(fileURLToPath(import.meta.url)), '..', 'data');
let cache;

export function quran() {
  if (cache) return cache;
  cache = new Map();
  let basmala = null; // 1:1 dan olinadi — qo'lda yozilmaydi
  for (const line of readFileSync(join(DATA, 'quran', 'quran-uthmani.txt'), 'utf8').split('\n')) {
    const m = line.match(/^(\d+)\|(\d+)\|(.*)$/);
    if (!m) continue;
    let [, s, a, text] = m;
    if (s === '1' && a === '1') basmala = text.trim() + ' ';
    if (a === '1' && s !== '1' && s !== '9' && basmala && text.startsWith(basmala)) text = text.slice(basmala.length);
    cache.set(`${s}:${a}`, text.trim());
  }
  if (cache.size !== 6236) throw new Error(`Kutilgan 6236 oyat, topildi ${cache.size}`);
  return cache;
}

export function ayahRange(surah, from, to) {
  const out = [];
  for (let a = from; a <= (to ?? from); a++) {
    const t = quran().get(`${surah}:${a}`);
    if (!t) throw new Error(`Oyat topilmadi: ${surah}:${a}`);
    out.push({ ayah: a, text: t });
  }
  return out;
}

const DIACRITICS = /[ؐ-ًؚ-ٰٟۖ-ۭـ]/g;
export const bare = (t) => t.replace(DIACRITICS, '').replace(/ٱ/g, 'ا');
