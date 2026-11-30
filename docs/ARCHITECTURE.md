# Anbiyolar — arxitektura

## Papka tuzilmasi

```
anbiyolar/
├── README.md              # loyiha haqida, ishga tushirish
├── docs/TOPSHIRIQ.md      # dastlabki texnik topshiriq
├── SOURCES.md             # Qur'on matni, tarjima, hadis raqamlash tizimlari
├── CONTRIBUTING.md        # ma'lumot qo'shish va belgilash qoidalari
├── VERIFICATION.md        # tekshiruv hisoboti (avtomatik yaratiladi)
├── package.json
├── docs/ARCHITECTURE.md   # shu fayl
├── scripts/
│   ├── validate.mjs       # npm run validate — sxema + o'zaro havolalar
│   ├── quran.mjs          # Tanzil matnini o'qish (basmala 1:1 dan ajratiladi)
│   ├── fetch-ayat.mjs     # oyat bloklarining arabcha matnini Tanzildan to'ldiradi
│   ├── check-refs.mjs     # barcha Qur'on havolalarini arabcha matni bilan chiqaradi
│   ├── count-mentions.mjs # ismning Qur'ondagi zikr soni
│   ├── list-pending.mjs   # tekshirilishi kerak joylar ro'yxati
│   └── build-basemap.mjs  # xarita asosini Natural Earth dan bir marta yaratadi
├── data/
│   ├── schema.json        # barcha fayl turlari uchun yagona JSON Schema ($defs)
│   ├── index.json         # ro'yxat, tartib, filtr maydonlari, kitoblar
│   ├── intro.json
│   ├── regions.json
│   ├── lineage.json
│   ├── quran/             # Tanzil Usmoniy matni (o'zgartirilmagan, litsenziyasi bilan)
│   ├── prophets/<id>.json
│   └── disputed/<id>.json
└── src/
    ├── main.tsx
    ├── routes/            # Home (vaqt chizig'i + qidiruv/filtrlar), ProphetPage, DisputedPage, IntroPage, MapPage, TreePage
    ├── components/        # Claim, GradeBadge, Ayah, Hadith, SourceList, ArabicText, ...
    ├── data/              # JSON yuklash, tiplar, basemap.json (xarita asosi)
    ├── state/             # tema (kun/tun), "Faqat Qur'on va sahih" rejimi — localStorage
    └── styles/            # CSS o'zgaruvchilar, geometrik naqshlar (SVG)
```

## Texnologiya tanlovi

| Qatlam | Tanlov | Asos |
|---|---|---|
| Qurish | **Vite + React + TypeScript** | Statik `dist/` — server kerak emas. TS ma'lumot tiplarini sxemaga bog'lab, xatolarni kompilyatsiyada ushlaydi. |
| Marshrut | **React Router, HashRouter** | Har qanday statik hostingda (GitHub Pages, oddiy papka) qayta yuklashda 404 bermaydi. |
| Ma'lumot | JSON fayllar, `fetch` orqali dinamik yuklanadi | Kodga "qattiq" yozilmaydi; ma'lumotni dasturchisiz ham tahrirlash mumkin. Sahifa ochilganda faqat kerakli payg'ambar fayli yuklanadi. |
| Validatsiya | **Ajv (JSON Schema 2020-12)** | Standart, `npm run validate` va CI da ishlaydi. Qo'shimcha: id/tartib/hudud havolalari. |
| Xarita | **Statik SVG xarita** | Quruqlik konturi Natural Earth 1:50m dan bir marta qayta ishlanib `src/data/basemap.json` ga yozilgan (~80 KB, faqat xarita sahifasida yuklanadi). Tashqi tile server yo'q. Hududlar — markaz + radius, taxminiylari uzuq chiziq bilan. |
| Shajara | SVG, qo'lda joylashtirilgan tugunlar | Aloqalar soni kam (~15); kutubxona ortiqcha. |
| Shriftlar | Amiri (oyatlar), Scheherazade New (boshqa arabcha), lotin uchun tizim/serif | Ikkalasi SIL OFL; `@fontsource` orqali saytning o'zida. |
| Qidiruv | Mijoz tomonida `index.json` bo'yicha | 30 ta yozuv uchun qidiruv kutubxonasi kerak emas. |

## Ma'lumot modeli — asosiy qarorlar

1. **Da'vo (`claim`) — eng kichik birlik.** Har bir gap o'z belgisi (`grade`) va manbalari bilan. UI "Faqat Qur'on va sahih" rejimida `grade ∉ {quran, sahih}` bo'lgan da'volarni yashiradi.
2. **Manbasiz da'vo sxema darajasida taqiqlangan:** `sources` bo'sh bo'lsa, `needs_source: true` va matnda `[Manba tekshirilishi kerak]` majburiy.
3. **`verified`** — har bir manbada. Qur'on havolalari `npm run check-refs` chiqargan arabcha matn bilan ko'z bilan solishtirilgandan keyingina `true` qilinadi. Hadis raqamlari va tafsir/tarix havolalari asl nashrda tekshirilmaguncha `false` — UI ularni «tekshirilmagan» deb ko'rsatadi.
4. **Oyat arabcha matni qo'lda yozilmaydi:** `arabic_source: "pending"` → skript Tanzil faylidan to'ldiradi va `"tanzil-uthmani"` qiladi.
5. **Hadis:** to'plam, kitob/bob, raqam, raqamlash tizimi, muhaddis bahosi va baho egasi — alohida maydonlar. Raqam aniq bo'lmasa `number: null`.
6. **Ixtilofli blok** (`disputed`) faqat `zaif | isroiliyyot | ixtilofli` belgilarini qabul qiladi; `views[]` har bir qarashni ulamolari va dalili bilan saqlaydi.
7. **Aniq yillar yo'q:** davr `after/before/contemporaries` havolalari va nisbiy matn bilan beriladi.
