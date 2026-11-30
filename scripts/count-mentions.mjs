// Ismning Qur'ondagi zikr sonini sanaydi (Tanzil Usmoniy matni bo'yicha).
// Foydalanish: node scripts/count-mentions.mjs <shakl1> [shakl2 ...] [--exclude=2:111,2:135] [--list]
//   Harakatlar olib tashlanadi; old qo'shimchalar (و ف)+(يا ي ل ب ك) va tanwinli alif (ـا) hisobga olinadi.
//   --only: faqat shu oyatlar sanaladi (ism sifat bilan bir xil yozilganda, masalan Solih).
//   --exclude: bir xil yoziladigan, lekin boshqa ma'nodagi so'zlar uchradigan oyatlar (qo'lda tekshirilgan).
import { quran, bare } from './quran.mjs';
const args = process.argv.slice(2);
const forms = args.filter((a) => !a.startsWith('--')).map(bare);
const only = new Set((args.find((a) => a.startsWith('--only=')) ?? '--only=').slice(7).split(',').filter(Boolean));
const exclude = new Set((args.find((a) => a.startsWith('--exclude=')) ?? '--exclude=').slice(10).split(',').filter(Boolean));
if (!forms.length) { console.error('Foydalanish: node scripts/count-mentions.mjs <arabcha ism> [boshqa shakl] [--exclude=s:a,...]'); process.exit(1); }
const re = new RegExp(`^(و|ف)?(يا|ي|ل|ب|ك)?(${forms.join('|')})ا?$`);
const hits = [], skipped = [];
for (const [ref, text] of quran()) for (const w of bare(text).split(/\s+/)) if (re.test(w)) (exclude.has(ref) || (only.size && !only.has(ref)) ? skipped : hits).push(ref);
const suras = new Set(hits.map((r) => r.split(':')[0]));
console.log(`${args.filter((a) => !a.startsWith('--')).join('/')}: ${hits.length} marta, ${suras.size} ta surada${skipped.length && !only.size ? ` (istisno: ${skipped.join(', ')})` : ''}${only.size ? ' (faqat qo\'lda tanlangan oyatlar)' : ''}`);
if (args.includes('--list')) console.log(hits.join(', '));
