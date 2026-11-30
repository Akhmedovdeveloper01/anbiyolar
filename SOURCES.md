# Manbalar

Loyihada ishlatilgan barcha manbalar va ularning holati. `data/` dagi `bibliography[].key`
va `translation_source` qiymatlari shu fayldagi kalitlarga mos keladi.

## 1. Qur'on matni — `tanzil-uthmani`

| | |
|---|---|
| Manba | Tanzil Project — Usmoniy matn, versiya 1.1 |
| Fayl | `data/quran/quran-uthmani.txt` (o'zgartirilmagan nusxa, mualliflik bloki bilan) |
| Yuklangan sana | 2026-11-30, `https://tanzil.net/pub/download/` (format: `sura\|oyat\|matn`) |
| SHA-256 | `bf4f57b968d03f4131c070b1e285da9be0e0a108a21c910e872801ca273312c8` |
| Litsenziya | Creative Commons Attribution 3.0. Matnni o'zgartirish taqiqlangan; manba (Tanzil) ko'rsatilishi va tanzil.net ga havola berilishi shart — saytning pastki qismida berilgan. |

**Qanday ishlatiladi.** Oyatning arabcha matni JSON ga qo'lda yozilmaydi: `npm run fetch-ayat`
uni shu fayldan oladi. Matnga o'zgartirish kiritilmaydi; faqat ikkita texnik amal bajariladi:
1. Tanzil fayli 1- va 9-suradan boshqa suralarning 1-oyati boshiga basmalani qo'shib yozadi —
   u oyat matnidan ajratiladi (basmala satri 1:1 dan olinadi, qo'lda yozilmaydi).
2. Oraliq oyatlar orasiga oyat raqami belgisi `۝` va arabcha raqam qo'yiladi.

`npm run check-refs` barcha `type: "quran"` manbalar mavjud oyatga ishora qilishini tekshiradi
va mazmunini ko'z bilan solishtirish uchun matnni chiqaradi.

## 2. O'zbekcha ma'no tarjimasi — `anbiyolar-draft`

**Holat: vaqtinchalik.** Hozirgi tarjimalar — loyihaning ishchi ma'no tarjimasi; mutaxassis
tekshiruvidan o'tmagan. UI da har bir oyat yonida «ishchi tarjima» belgisi turadi.

Mualliflik huquqi masalasi: mavjud nashr etilgan o'zbekcha tarjimalar (masalan, Alouddin Mansur,
Shayx Muhammad Sodiq Muhammad Yusuf «Tafsiri Hilol») mualliflik huquqi bilan himoyalangan.
Ulardan birini ishlatish uchun **huquq egasining yozma ruxsati** kerak. Ruxsat olinsa:
- `translation_source` qiymati shu tarjima kaliti bilan almashtiriladi;
- bu bo'limga nashr ma'lumotlari va ruxsat sharti yoziladi.

## 3. Hadis to'plamlari

| Kalit | To'plam | Raqamlash tizimi |
|---|---|---|
| `bukhari` | Imom Buxoriy, «Al-Jome' as-sahih» | Muhammad Fuod Abdulboqiy (Fath al-Boriy nashri bilan mos raqamlash) |
| `muslim` | Imom Muslim, «Al-Musnad as-sahih» | Muhammad Fuod Abdulboqiy |
| `tirmidhi`, `abu-dawud`, Nasoiy, Ibn Moja | Sunan to'plamlari | sunnah.com raqamlashi (hadith-api) |
| `ahmad`, `ibn-hibban`, `hakim` | Musnad, Sahih, Mustadrak | Tekshirilmagan — nashr tanlanishi kerak |

**Tekshiruv manbasi.** Hadis raqamlari va sunan to'plamlaridagi muhaddislar bahosi ochiq ma'lumotlar to'plami
bilan tekshirilgan:

| | |
|---|---|
| To'plam | *fawazahmed0/hadith-api* v1 — `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/` |
| Ishlatilgan nashrlar | `eng-bukhari`, `eng-muslim`, `eng-abudawud`, `eng-tirmidhi`, `eng-nasai`, `eng-ibnmajah` (2026-11-30 da yuklangan) |
| Raqamlash | Buxoriy — `hadithnumber` (Fath al-Boriy / Abdulboqiy raqamlashi); Muslim — `arabicnumber` ning butun qismi (Abdulboqiy); sunan to'plamlari — sunnah.com raqamlashi |
| Baholar | Albony, Ahmad Shokir, Bashshor Avvod Ma'ruf, Zubayr Ali Zay, Shuayb Arnaut va boshqalarning baholari shu to'plamdagi `grades` maydonidan |

Har bir raqamning matni chiqarilib, da'vo mazmuniga mosligi tekshirilgan (`npm run hadith-show -- Buxoriy 3340`).
Bosma nashr bilan solishtirilmagan — bu `VERIFICATION.md` da cheklov sifatida qayd etilgan.

**Qoida.** Yangi hadis raqami faqat yuqoridagi usul yoki bosma nashr bilan tekshirilgandan keyin `number` maydoniga
yoziladi va `verified: true` qilinadi. Shungacha `number: null`, taxminiy raqam esa `ref` maydonida «Nomzod raqam(lar)»
deb yoziladi va UI da «tekshirilmagan» belgisi chiqadi.

Buxoriy va Muslim hadislari uchun baho: «sahih (Sahih kitobiga kiritgan)». Boshqa to'plamlarda baho va uni bergan
muhaddis `authenticity.by` da ko'rsatiladi. Ibn Hibbon, Hokim va Ahmad to'plamlari ochiq ma'lumotda yo'q — ulardagi
rivoyatlar hozircha tekshirilmagan.

## 4. Tafsirlar

| Kalit | Asar | Muallif |
|---|---|---|
| `ibn-kathir-tafsir` | «Tafsir al-Qur'on al-Azim» | Ibn Kasir |
| `tabari` | «Jome' al-bayon an ta'vil oy al-Qur'on» | Ibn Jarir Tabariy |
| `qurtubi` | «Al-Jome' li ahkom al-Qur'on» | Qurtubiy |

Hozircha havolalar oyat tafsiri darajasida (`on_ayah`). Jild/sahifa ko'rsatilsa, nashr ham
(`edition`) yozilishi shart.

## 5. Tarix va qisas kitoblari

| Kalit | Asar | Muallif |
|---|---|---|
| `ibn-kathir-qisas` | «Qisas al-anbiyo» | Ibn Kasir |
| `ibn-kathir-bidaya` | «Al-Bidoya van-Nihoya» | Ibn Kasir |

## 6. Shriftlar

Amiri va Scheherazade New — SIL Open Font License 1.1, `@fontsource` paketlari orqali
saytning o'zida joylashgan (tashqi CDN ishlatilmaydi).

## 7. Xarita asosi

Quruqlik konturi — Natural Earth 1:50m (public domain), `world-atlas@2.0.2` paketi orqali `scripts/build-basemap.mjs`
bilan bir marta qayta ishlanib, `src/data/basemap.json` ga yozilgan.
