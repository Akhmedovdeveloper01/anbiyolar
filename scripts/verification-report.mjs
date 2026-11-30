// VERIFICATION.md ni ma'lumotdan yaratadi: tekshirilmagan yoki shubhali barcha joylar (fayl, maydon, sabab, tavsiya).
// Foydalanish: node scripts/verification-report.mjs > VERIFICATION.md
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { DATA } from './quran.mjs';

const PH = '[Manba tekshirilishi kerak]';
const files = ['index.json', 'intro.json', 'regions.json', 'lineage.json',
  ...['prophets', 'disputed'].flatMap((d) => readdirSync(join(DATA, d)).filter((f) => f.endsWith('.json')).map((f) => `${d}/${f}`))];

const rows = { hadith: [], tafsir: [], tarix: [], matn: [], qarash: [] };
const stat = { quran: 0, quranV: 0, hadith: 0, hadithV: 0, ayat: 0, draftTr: 0, claims: 0 };
const cut = (s, n = 80) => (s.length > n ? s.slice(0, n - 1) + '…' : s).replace(/\|/g, '/');

for (const f of files) {
  const walk = (n, path, ctx) => {
    if (Array.isArray(n)) return n.forEach((x, i) => walk(x, `${path}[${i}]`, ctx));
    if (!n || typeof n !== 'object') return;
    if (typeof n.text === 'string' && n.grade) { stat.claims++; ctx = n.text; }
    if (n.surah_name) { stat.ayat++; if (n.translation_source === 'anbiyolar-draft') stat.draftTr++; }
    if (n.type === 'quran') { stat.quran++; if (n.verified) stat.quranV++; }
    if (n.type === 'hadith') {
      stat.hadith++; if (n.verified) stat.hadithV++;
      else rows.hadith.push([f, path, cut(`${n.collection}${n.collection_other ? ' — ' + n.collection_other : ''}; roviy: ${n.narrator ?? '—'}`),
        n.collection === 'Boshqa' ? "Ochiq raqamli to'plamda yo'q; raqam va baho tekshirilmagan" : "Bob sarlavhasidagi sanadsiz (ta'liq) iqtibos — raqami yo'q",
        n.collection === 'Boshqa' ? "Bosma nashrda (masalan, Ibn Hibbon — Arnaut tahqiqi) raqam va bahoni topib yozish" : "Fath al-Boriydagi bob nomini aniqlab, `chapter` maydoniga yozish"]);
    }
    if ((n.type === 'tafsir' || n.type === 'tarix') && !n.verified)
      rows[n.type].push([f, path, cut(`${n.ref} — da'vo: ${ctx ?? ''}`, 120), "Jild/sahifa ko'rsatilmagan; mazmuni asl matnda tekshirilmagan", "Asl nashrda tegishli joyni topib, `edition`, `volume`, `page` ni to'ldirish va `verified: true` qilish"]);
    if (n.needs_source && typeof n.text === 'string') rows.matn.push([f, path, cut(n.text.replace(PH, '').trim(), 120), "Manba topilmagan", "Manba topilsa qo'shish, topilmasa da'voni olib tashlash"]);
    if (Array.isArray(n.held_by) && n.held_by.includes(PH)) rows.qarash.push([f, path, cut(n.position, 100), "Qarashni aytgan ulamolar manbada tekshirilmagan", "Tafsirdan qarash egalarini aniqlab, `held_by` ga yozish"]);
    for (const [k, v] of Object.entries(n)) walk(v, path ? `${path}.${k}` : k, ctx);
  };
  walk(JSON.parse(readFileSync(join(DATA, f), 'utf8')), '', undefined);
}

const table = (list) => ['| Fayl | Maydon | Mazmun | Sabab | Tavsiya |', '|---|---|---|---|---|',
  ...list.map(([f, p, m, s, t]) => `| ${f} | \`${p}\` | ${m} | ${s} | ${t} |`)].join('\n');
const total = Object.values(rows).reduce((a, r) => a + r.length, 0);

console.log(`# Tekshiruv hisoboti (VERIFICATION)

> Bu fayl \`node scripts/verification-report.mjs > VERIFICATION.md\` bilan ma'lumotdan avtomatik yaratiladi.
> Qo'lda tahrir qilmang — ma'lumotni tuzatib, qayta yarating.

## 1. Nima tekshirildi va qanday

| Obyekt | Soni | Tekshirilgan | Usul |
|---|---|---|---|
| Qur'on havolalari (sura:oyat) | ${stat.quran} | ${stat.quranV} | Har bir havola Tanzil Usmoniy matnidan chiqarilib (\`npm run check-refs\`), arabcha matn da'vo mazmuniga mosligi ko'z bilan solishtirildi. |
| Oyat bloklarining arabcha matni | ${stat.ayat} | ${stat.ayat} | Matn faqat Tanzil faylidan skript bilan olinadi; \`npm run fetch-ayat\` har safar mavjud matnni Tanzil bilan solishtiradi. |
| Hadis havolalari | ${stat.hadith} | ${stat.hadithV} | Raqamlar ochiq to'plam *fawazahmed0/hadith-api* (sunnah.com raqamlashi) bo'yicha tekshirildi: har bir raqamning inglizcha matni chiqarilib, da'vo mazmuniga mosligi kalit so'z va ko'z bilan solishtirildi. Buxoriy va Muslimdan boshqa to'plamlarda muhaddislar bahosi ham shu ma'lumotdan olindi. |
| Qur'ondagi zikr soni | 25 | 25 | \`scripts/count-mentions.mjs\` bilan Tanzil matnidan avtomatik sanaldi; omonimlar alohida ko'rsatilgan. |

**Cheklovlar (muhim):**
- Tekshiruv raqamli manbalar bilan o'tkazildi, bosma nashrlar bilan solishtirilmagan.
- Tekshiruvni sun'iy intellekt yordamchisi o'tkazgan. Ma'lumotlar \`status: "draft"\` holatida — **Islom ilmlari mutaxassisining ko'rib chiqishi talab qilinadi**.
- O'zbekcha oyat tarjimalari (${stat.draftTr} ta blok) — loyihaning ishchi tarjimasi, mutaxassis tekshiruvidan o'tmagan (\`SOURCES.md\`, 2-bo'lim).
- Tekshiruv jarayonida tuzatilganlar: Termiziy 3505 (Zun-Nun duosi) hasan → sahih; Termiziy 2863 (Yahyoning besh amri) hasan → sahih; Termiziy 3617 (Isoning dafni) zaif → ixtilofli (muhaddislar bahosi turlicha); Termiziy 3117 (Isroilning taomi) sahih bo'lgani uchun ixtilofli blokdan asosiy qismga ko'chirildi; Odam/Dovud umri haqidagi da'vo hadis matniga moslandi.

## 2. Tekshirilmagan joylar — jami ${total}

| Tur | Soni |
|---|---|
| Hadis (raqami yoki bahosi tekshirilmagan) | ${rows.hadith.length} |
| Tafsir havolalari | ${rows.tafsir.length} |
| Tarix/qisas havolalari | ${rows.tarix.length} |
| Manbasiz da'volar | ${rows.matn.length} |
| Qarash egalari aniqlanmagan | ${rows.qarash.length} |

### 2.1. Hadislar
${table(rows.hadith)}

### 2.2. Manbasiz da'volar
${table(rows.matn)}

### 2.3. Qarash egalari
${table(rows.qarash)}

### 2.4. Tafsir havolalari
${table(rows.tafsir)}

### 2.5. Tarix va qisas havolalari
${table(rows.tarix)}
`);
