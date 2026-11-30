# Ma'lumot qo'shish va belgilash qoidalari

Bu loyihada **ishonchlilik dizayndan ustun turadi**. Chiroyli, lekin manbasi noaniq ma'lumotdan
ko'ra bo'sh joy va `[Manba tekshirilishi kerak]` belgisi afzal.

## 1. Ish tartibi

```bash
npm install
npm run dev              # ilovani ishga tushirish
# ... data/ dagi JSON ni tahrirlash ...
npm run fetch-ayat       # yangi oyatlarning arabcha matnini Tanzil faylidan to'ldirish
npm run check-refs       # barcha Qur'on havolalarini arabcha matni bilan chiqarish (ko'z bilan solishtirish uchun)
npm run validate         # sxema va o'zaro havolalarni tekshirish — xatosiz o'tishi shart
npm run list-pending     # tekshirilishi kerak bo'lgan joylar ro'yxati
```

## 2. Ishonchlilik belgilari (`grade`)

| Belgi | Kod | Qachon qo'yiladi |
|---|---|---|
| 🟢 Qur'on | `quran` | Ma'lumot oyatning **o'zida** bor (tafsir xulosasi emas) |
| 🟢 Sahih | `sahih` | Buxoriy, Muslim yoki muhaddislar sahih degan hadisda bor |
| 🟡 Hasan / tafsir | `hasan` | Hasan hadis yoki mo'tabar mufassirlarning kelishilgan tafsiri |
| 🟠 Zaif | `zaif` | Sanadi zaif rivoyat — faqat izoh sifatida |
| 🔴 Isroiliyyot | `isroiliyyot` | Ahli kitob manbalaridan olingan ma'lumot |
| ⚪ Ixtilofli | `ixtilofli` | Ulamolar orasida kelishmovchilik bor — `views[]` bilan qarashlarni yozing |

**Qat'iy qoidalar:**

- Mavzu' (to'qima) rivoyatlar **umuman kiritilmaydi**.
- Aniq yil va sanalar berilmaydi. Taxminiy joy yoki vaqt bo'lsa — `"approximate": true` va manba.
- Manbasiz da'vo: `"sources": []`, `"needs_source": true` va matnda `[Manba tekshirilishi kerak]`.
  Sxema buni majburiy qiladi.
- Oyat matni, oyat raqami, hadis raqami va muhaddis bahosi **xotiradan yozilmaydi**.
- Fiqhiy hukm chiqarilmaydi.
- «Ixtilofli masalalar va zaif rivoyatlar» blokiga (`disputed`, `weak_reports`) faqat
  `zaif`, `isroiliyyot` yoki `ixtilofli` belgili da'volar kiradi. Sxema boshqasini rad etadi.
- Payg'ambarlar, sahobalar va farishtalar hech qanday shaklda tasvirlanmaydi.

## 3. Manba yozish

### Qur'on
```json
{ "type": "quran", "surah": 11, "ayah_from": 40, "ayah_to": null, "ref": "Hud surasi, 40", "verified": false }
```
`verified: true` faqat `npm run check-refs` chiqargan arabcha matn da'vo mazmuniga mos ekani
**ko'z bilan tekshirilgandan keyin** qo'yiladi.

### Oyat bloki (`ayat[]`)
`arabic: null`, `arabic_source: "pending"` deb qoldiring — `npm run fetch-ayat` matnni o'zi qo'yadi.
Arabcha matnni hech qachon qo'lda yozmang yoki nusxa ko'chirmang (hatto basmalani ham).
Tarjima oyatni **to'liq** qamrab olishi kerak — qisqartirilgan («...») tarjima taqiqlanadi.
`translation_source` — `SOURCES.md` dagi tarjima kaliti.

### Hadis
```json
{
  "type": "hadith", "collection": "Buxoriy", "book": "Kitob ahodis al-anbiyo", "chapter": null,
  "number": null, "numbering": "Muhammad Fuod Abdulboqiy", "narrator": "Abu Hurayra",
  "authenticity": { "grade": "sahih", "by": "Buxoriy (Sahih kitobiga kiritgan)" },
  "ref": "Nomzod raqam(lar): 3340 — [Manba tekshirilishi kerak]", "verified": false
}
```
- `number` faqat `SOURCES.md` dagi nashrda tekshirilgandan keyin to'ldiriladi, so'ng `verified: true`.
- Buxoriy va Muslimdan boshqa to'plamlarda `authenticity.by` — bahoni bergan muhaddis
  (masalan, «Termiziy: hasan sahih»). Noma'lum bo'lsa: `"grade": "noma'lum", "by": "[Manba tekshirilishi kerak]"`.

### Tafsir va tarix
`work`, `author`, `on_ayah` (tafsir uchun). Jild yoki sahifa yozilsa, `edition` majburiy.

## 4. Yangi payg'ambar yoki shaxs qo'shish

1. `data/prophets/<id>.json` yoki `data/disputed/<id>.json` yarating (`id` — lotin kichik harf, fayl nomi bilan bir xil).
2. `data/index.json` dagi yozuvning `status` maydonini `"draft"` qiling.
3. Qur'ondagi zikr sonini qo'lda sanamang: `node scripts/count-mentions.mjs <arabcha ism> [boshqa shakl] [--exclude=s:a] [--only=s:a,...]`.
   Omonimlarni (masalan, «Hud» = «yahudiylar») `--exclude` bilan chiqaring va buni `method` maydonida yozing.
4. Hududlar — `data/regions.json` da (`basis` bilan), shajara aloqalari — `data/lineage.json` da.
5. `npm run validate` xatosiz o'tishi shart.

## 5. Holatlar (`status`)

`empty` → `draft` (to'ldirilgan, tekshirilmagan) → `review` (mutaxassis ko'rib chiqmoqda) → `approved`.
`approved` faqat ilmiy mutaxassis tasdig'idan keyin qo'yiladi.
