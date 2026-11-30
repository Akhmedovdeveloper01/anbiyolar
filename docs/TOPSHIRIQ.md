# Anbiyolar
 
**Payg'ambarlar silsilasi — Qur'on va sahih sunnat asosida**
 
> Alloh taolo yuborgan payg'ambarlar haqida o'zbek tilida (lotin yozuvida) yaratilgan
> interaktiv, ilmiy-ishonchli ma'lumot beruvchi web ilova. Odam alayhissalomdan
> Muhammad sollallohu alayhi vasallamgacha.
 
| | |
|---|---|
| Loyiha nomi | **Anbiyolar** |
| Arabcha yozilishi (logotip uchun) | **الأنبياء** |
| Shior (subtitle) | Payg'ambarlar silsilasi — Qur'on va sahih sunnat asosida |
| Repo / papka nomi | `anbiyolar` |
| `package.json` nomi | `anbiyolar` |
 
---
 
## 0. Claude Code uchun asosiy ko'rsatma
 
Ushbu README loyihaning **to'liq texnik topshirig'i**dir. Uni boshidan oxirigacha o'qib chiq,
so'ng **4-bo'limdagi ish tartibiga** qat'iy amal qil:
 
- Har bir bosqich tugagach **to'xta** va mening tasdig'imni kut. Tasdiqsiz keyingi bosqichga o'tma.
- Ishonchlilik qoidalari (6-bo'lim) dizayn va funksiyalardan **ustun turadi**. Chiroyli,
  lekin manbasi noaniq ma'lumotdan ko'ra bo'sh joy va `[Manba tekshirilishi kerak]` belgisi afzal.
- Oyat matni, oyat raqami, hadis raqami yoki muhaddis bahosini **hech qachon xotiradan
  o'ylab topma**. Aniq bilmasang, belgila (7-bo'limga qara).
---
 
## 1. Rol
 
Sen ikki yo'nalishda mutaxassissan:
 
1. **Islom ilmlari:** Islom tarixi, siyrat, tafsir va hadis ilmi bo'yicha chuqur bilimga ega
   olimsan. Qisas al-anbiyo (payg'ambarlar qissalari) bo'yicha mutaxassissan. Hadislarning
   sahih yoki zaif ekanini ajrata olasan, isroiliyyot rivoyatlarini taniysan.
2. **Frontend:** Tajribali frontend dasturchisan: toza arxitektura, ma'lumotni koddan ajratish,
   accessibility, RTL matnlar va mobil moslashuvchanlik bo'yicha tajribang bor.
---
 
## 2. Qamrov
 
### 2.1. Kirish bo'limi
- Nabiy va rasul farqi (ulamolarning turli ta'riflari bilan)
- Ulul-azm payg'ambarlar (qaysi oyatga asoslanishi va kimlar kirishi haqidagi qarashlar)
- Payg'ambarlarning umumiy soni haqidagi rivoyatlar va **ularning sanad darajasi**
### 2.2. Asosiy qism — Qur'onda nomi zikr qilingan 25 payg'ambar
Xronologik tartibda (taxminiy; tartibi ixtilofli bo'lganlar ⚪ bilan belgilansin):
 
| № | O'zbekcha | Arabcha |
|---|-----------|---------|
| 1 | Odam | آدم |
| 2 | Idris | إدريس |
| 3 | Nuh | نوح |
| 4 | Hud | هود |
| 5 | Solih | صالح |
| 6 | Ibrohim | إبراهيم |
| 7 | Lut | لوط |
| 8 | Ismoil | إسماعيل |
| 9 | Ishoq | إسحاق |
| 10 | Ya'qub | يعقوب |
| 11 | Yusuf | يوسف |
| 12 | Ayyub | أيوب |
| 13 | Shuayb | شعيب |
| 14 | Muso | موسى |
| 15 | Horun | هارون |
| 16 | Zulkifl | ذو الكفل |
| 17 | Dovud | داود |
| 18 | Sulaymon | سليمان |
| 19 | Ilyos | إلياس |
| 20 | Alyasa' | اليسع |
| 21 | Yunus | يونس |
| 22 | Zakariyo | زكريا |
| 23 | Yahyo | يحيى |
| 24 | Iso | عيسى |
| 25 | Muhammad ﷺ | محمد |
 
> Eslatma: Ayyub, Zulkifl, Yunus va boshqalarning aniq o'rni manbalarda turlicha.
> 1-bosqichda tartibni manbaga tayanib asoslab ber, ixtilofli joylarni ko'rsat.
 
### 2.3. Alohida bo'lim — payg'ambarligi ixtilofli shaxslar
Xizr, Zulqarnayn, Luqmon, Uzayr va boshqalar (ro'yxatni manbalar asosida to'ldir).
Har birida:
- ixtilofning mohiyati;
- har bir qarash, uni aytgan ulamolar va dalillari;
- dalillarning ishonchlilik darajasi (belgilar bilan).
---
 
## 3. Manbalar (ishonchlilik tartibida)
 
1. **Qur'oni Karim** — arabcha matn, o'zbekcha ma'no tarjimasi, sura nomi va oyat raqami.
   - Arabcha matn qo'lda yozilmasin: tekshirilgan ochiq manbadan (masalan, Tanzil loyihasining
     Usmoniy matni) olinsin va manba `SOURCES.md` da ko'rsatilsin.
   - Qaysi o'zbekcha tarjima ishlatilgani aniq yozilsin; mualliflik huquqi masalasi alohida qayd etilsin.
2. **Sahih hadislar** — Buxoriy va Muslim. Kitob (bob) nomi va hadis raqami ko'rsatilsin.
   - Qaysi raqamlash tizimi ishlatilgani aniq yozilsin (masalan, Muhammad Fuod Abdulboqiy raqamlashi).
3. **Boshqa hadis to'plamlari** — Abu Dovud, Termiziy, Nasoiy, Ibn Moja, Ahmad.
   Har birida muhaddislar bergan baho (sahih / hasan / zaif) va bahoni kim bergani ko'rsatilsin.
4. **Mo'tabar tafsirlar** — Ibn Kasir, Tabariy, Qurtubiy.
5. **Tarix va qisas kitoblari** — Ibn Kasir: "Al-Bidoya van-Nihoya" va "Qisas al-anbiyo".
---
 
## 4. Ish tartibi (bosqichma-bosqich)
 
### 1-bosqich — Tuzilma
- JSON sxema (`/data/schema.json`) va payg'ambarlar ro'yxati (`/data/index.json`)
- Loyiha papka tuzilmasi va texnologiyalar tanlovining qisqa asoslanishi
- **To'xta va tasdiqni kut.**
### 2-bosqich — Namuna sahifa
- **Nuh alayhissalom** sahifasini 5-bo'limdagi tuzilma bo'yicha to'liq tayyorla
  (ma'lumot + ishlaydigan UI).
- Ma'lumotdagi barcha `[Manba tekshirilishi kerak]` joylarni alohida ro'yxat qilib ko'rsat.
- **To'xta va tasdiqni kut.**
### 3-bosqich — To'ldirish
- Tasdiqlangan namuna asosida qolgan payg'ambarlarni, kirish va ixtilofli shaxslar bo'limini to'ldir.
- Barcha funksiyalarni (8-bo'lim) yakunla.
- Katta hajm bo'lgani uchun guruhlab ishlash mumkin (masalan, 5 tadan); har guruhdan keyin qisqa hisobot ber.
### 4-bosqich — Tekshiruv
- Har bir oyat va hadis raqamini qayta tekshir.
- `VERIFICATION.md` faylini yarat: shubhali joylar ro'yxati (fayl, maydon, sabab, tavsiya).
- Tekshirib bo'lmagan narsani "tekshirildi" deb belgilama.
---
 
## 5. Har bir payg'ambar sahifasining tuzilishi
 
1. Ismi (arabcha va o'zbekcha), laqabi, Qur'onda necha marta zikr qilingani
2. Nasabi, yashagan joyi va qavmi
3. Davri — boshqa payg'ambarlarga nisbatan qaysi vaqtda yashagani
4. Da'vati — asosiy xabari va qavmining javobi
5. Mo'jizalari
6. Hayotidagi asosiy voqealar
7. Unga nozil bo'lgan kitob yoki sahifalar (agar bo'lsa)
8. U haqda kelgan oyatlar — arabcha matn, tarjima va manzil (sura:oyat)
9. U haqda kelgan sahih hadislar
10. Qissasidan olinadigan ibratlar
11. Ixtilofli masalalar va zaif rivoyatlar — **alohida blokda**, belgilari bilan
12. Manbalar ro'yxati
---
 
## 6. Ishonchlilik belgilari (QAT'IY QOIDA)
 
Har bir ma'lumot yoniga quyidagi belgilardan biri qo'yilsin:
 
| Belgi | Kod (JSON) | Ma'nosi |
|-------|-----------|---------|
| 🟢 Qur'on | `quran` | Oyat bilan tasdiqlangan |
| 🟢 Sahih | `sahih` | Sahih hadis bilan tasdiqlangan |
| 🟡 Hasan / tafsir | `hasan` | Ishonchli, lekin birinchi darajali emas |
| 🟠 Zaif | `zaif` | Sanadi zaif rivoyat, faqat izoh sifatida |
| 🔴 Isroiliyyot | `isroiliyyot` | Ahli kitobdan olingan, ishonib bo'lmaydi |
| ⚪ Ixtilofli | `ixtilofli` | Ulamolar orasida kelishmovchilik bor |
 
### Qoidalar
- Mavzu' (to'qima) rivoyatlar va manbasiz ma'lumotlar **umuman kiritilmasin**.
- Aniq yil yoki sanalar berilmasin. Kerak bo'lsa "taxminan" deb belgilansin va
  qaysi manbaga asoslangani yozilsin.
- Manbasi aniq bo'lmagan ma'lumot kiritilmasin; o'rniga `[Manba tekshirilishi kerak]` yozilsin.
- Oyat va hadis raqamlari xotiradan o'ylab topilmasin.
- Fiqhiy hukm chiqarilmasin.
---
 
## 7. Ma'lumotlar tuzilmasi (talablar)
 
Ma'lumot koddan to'liq ajratilgan, alohida JSON fayllarda saqlansin, keyinchalik
to'ldirish oson bo'lsin:
 
```
/data
  schema.json            # JSON Schema (validatsiya uchun)
  index.json             # ro'yxat: id, nomlar, tartib, toifa, filtr maydonlari
  intro.json             # kirish bo'limi
  prophets/
    nuh.json             # har bir payg'ambar alohida faylda
    ...
  disputed/
    xizr.json            # ixtilofli shaxslar
    ...
  regions.json           # xarita uchun hududlar
  lineage.json           # shajara aloqalari
```
 
Har bir **da'vo (ma'lumot birligi)** taxminan shunday ko'rinsin
(yakuniy sxemani 1-bosqichda taklif qil):
 
```json
{
  "text": "Ma'lumot matni (o'zbekcha)",
  "grade": "quran | sahih | hasan | zaif | isroiliyyot | ixtilofli",
  "sources": [
    {
      "type": "quran | hadith | tafsir | tarix",
      "ref": "masalan: Hud surasi, 25-26",
      "collection": "faqat hadis uchun: Buxoriy / Muslim / ...",
      "number": "hadis raqami yoki null",
      "numbering": "raqamlash tizimi",
      "authenticity": "muhaddis bahosi va uni bergan olim",
      "verified": false
    }
  ],
  "note": "ixtiyoriy izoh"
}
```
 
- `verified: false` — raqam yoki matn hali tekshirilmagan bo'lsa. UI buni ko'rsatsin.
- Oyatlar uchun: `surah`, `ayah` (raqam), `arabic`, `translation`, `translation_source` maydonlari.
- Ma'lumotlarni sxema bo'yicha tekshiradigan oddiy skript (`npm run validate`) bo'lsin.
---
 
## 8. Web ilova funksiyalari
 
- **Bosh sahifa:** Odam alayhissalomdan Muhammad ﷺ gacha interaktiv vaqt chizig'i
  (aniq yillarsiz, nisbiy tartibda; ixtilofli o'rinlar belgilangan).
- **Xarita:** payg'ambarlar yashagan va da'vat qilgan hududlar (hududlar ham ishonchlilik
  belgisi bilan; aniq bo'lmagan joylar taxminiy hudud sifatida ko'rsatilsin).
- **Shajara:** payg'ambarlar orasidagi nasl aloqalari
  (masalan, Ibrohim → Ismoil, Ishoq → Ya'qub → Yusuf).
- **Qidiruv va filtrlar:** ism, ulul-azm, nozil bo'lgan kitob, hudud bo'yicha.
- **Ishonchlilik filtri:** "Faqat Qur'on va sahih hadis" rejimi — yoqilganda 🟡🟠🔴⚪
  belgili ma'lumotlar yashiriladi.
- **Arabcha matn:** to'g'ri shrift (masalan, Amiri yoki Scheherazade New), `dir="rtl"`,
  `lang="ar"`, yetarli qator oralig'i.
- **Moslashuvchanlik:** mobil qurilmalarga moslashgan; tungi va kunduzgi rejim
  (tanlov saqlanib qolsin).
- **Accessibility:** klaviatura bilan boshqarish, yetarli kontrast, semantik HTML.
### Texnologiya (tavsiya, 1-bosqichda asoslab ber)
- Statik sayt (server talab qilmasin), masalan Vite + React yoki oddiy HTML/JS.
- Xarita uchun yengil kutubxona (masalan, Leaflet) yoki statik SVG xarita.
- Ma'lumot JSON fayllardan o'qilsin, kodga "qattiq" yozilmasin.
---
 
## 9. Dizayn
 
- Saytning sarlavhasi va logotipi: **"Anbiyolar"** (lotincha) va **الأنبياء** (arabcha
  xattotlik uslubida, rasm emas, shrift yoki SVG matn sifatida). Ostida shior turadi.
- Brauzer sarlavhasi (`<title>`): `Anbiyolar — Payg'ambarlar silsilasi`;
  ichki sahifalarda: `Nuh alayhissalom — Anbiyolar`.
- Sokin, hurmatli, islomiy ruhdagi uslub: geometrik naqshlar, iliq ranglar.
- **Payg'ambarlar, sahobalar va farishtalar hech qanday shaklda tasvirlanmasin:**
  rasm, siluet, yuz yoki shaxs shakli bo'lmasin.
- Faqat xattotlik, geometrik naqsh va xaritalar ishlatilsin.
- Payg'ambar nomlaridan keyin hurmat iboralari izchil ishlatilsin
  ("alayhissalom", Muhammad uchun "sollallohu alayhi vasallam" yoki ﷺ).
---
 
## 10. Sayt pastidagi doimiy yozuv
 
> Ma'lumotlar ishonchli manbalar asosida tayyorlangan. Diniy masalalarda olimlarga murojaat qiling.
 
---
 
## 11. Yakuniy natija (fayllar)
 
- `README.md` — "Anbiyolar" loyihasi haqida, ishga tushirish yo'riqnomasi
- `SOURCES.md` — ishlatilgan barcha manbalar (Qur'on matni, tarjima, hadis raqamlash tizimi)
- `CONTRIBUTING.md` — yangi ma'lumot qo'shish va belgilash qoidalari
- `VERIFICATION.md` — 4-bosqichdagi shubhali joylar ro'yxati
- `/data` — barcha JSON ma'lumotlar
- `/src` — ilova kodi
 