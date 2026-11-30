# Anbiyolar · الأنبياء

**Payg'ambarlar silsilasi — Qur'on va sahih sunnat asosida**

Alloh taolo yuborgan payg'ambarlar haqida o'zbek tilida (lotin yozuvida) yaratilgan interaktiv web ilova:
Odam alayhissalomdan Muhammad sollallohu alayhi vasallamgacha. Har bir ma'lumot yonida uning
ishonchlilik darajasi va manbasi ko'rsatiladi.

> Ma'lumotlar ishonchli manbalar asosida tayyorlangan. Diniy masalalarda olimlarga murojaat qiling.

## Holati

Barcha ma'lumotlar **qoralama** (`status: "draft"`) holatida va Islom ilmlari mutaxassisining ko'rib
chiqishini kutmoqda. Qur'on havolalari va hadis raqamlari tekshirilgan; tafsir va tarix havolalari
hali tekshirilmagan. Batafsil: [VERIFICATION.md](VERIFICATION.md).

## Imkoniyatlar

- **Silsila** — Qur'onda nomi zikr qilingan 25 payg'ambarning nisbiy vaqt chizig'i (aniq yillarsiz; tartibi ixtilofli o'rinlar ⚪ bilan).
- **Payg'ambar sahifasi** — 12 bo'lim: ism va laqablar, nasab, davr, da'vat, mo'jizalar, voqealar, kitob, oyatlar (arabcha matn + tarjima), sahih hadislar, ibratlar, ixtilofli masalalar, manbalar.
- **Ixtilofli shaxslar** — Xizr, Zulqarnayn, Luqmon, Uzayr, Maryam: har bir qarash, uni aytganlar va dalil darajasi.
- **Xarita** — payg'ambarlar hududlari; taxminiy joylar uzuq chiziq bilan, rang — ishonchlilik darajasi. Internetga bog'liq emas.
- **Shajara** — nasl aloqalari va har birining manbasi.
- **Qidiruv va filtrlar** — ism (lotin/arab), ulul-azm, nozil bo'lgan kitob, hudud.
- **«Faqat Qur'on va sahih» rejimi** — 🟡🟠🔴⚪ belgili ma'lumotlarni yashiradi.
- Kunduzgi/tungi rejim, mobil moslashuv, klaviatura bilan boshqarish.

## Ishonchlilik belgilari

| Belgi | Ma'nosi |
|---|---|
| 🟢 Qur'on | Oyat bilan tasdiqlangan |
| 🟢 Sahih | Sahih hadis bilan tasdiqlangan |
| 🟡 Hasan / tafsir | Ishonchli, lekin birinchi darajali emas |
| 🟠 Zaif | Sanadi zaif rivoyat, faqat izoh sifatida |
| 🔴 Isroiliyyot | Ahli kitobdan olingan, ishonib bo'lmaydi |
| ⚪ Ixtilofli | Ulamolar orasida kelishmovchilik bor |

## Ishga tushirish

Node.js 18+ kerak.

```bash
npm install
npm run dev        # ishlab chiqish serveri: http://localhost:5173
npm run build      # ma'lumotni tekshiradi, so'ng statik saytni dist/ ga yig'adi
npm run preview    # yig'ilgan saytni ko'rish
```

`dist/` papkasi — to'liq statik sayt (server talab qilmaydi). Uni istalgan statik hostingga
(GitHub Pages, Netlify va h.k.) yoki oddiy papka sifatida joylash mumkin.

## Ma'lumotlar bilan ishlash

Ma'lumot koddan to'liq ajratilgan va `data/` papkasida JSON fayllarda saqlanadi
(`data/schema.json` — sxema). Yangi ma'lumot qo'shish qoidalari: [CONTRIBUTING.md](CONTRIBUTING.md).

| Buyruq | Vazifasi |
|---|---|
| `npm run validate` | Barcha fayllarni sxema va o'zaro havolalar bo'yicha tekshirish |
| `npm run fetch-ayat` | Oyat bloklarining arabcha matnini Tanzil faylidan to'ldirish (qo'lda yozilmaydi) |
| `npm run check-refs` | Barcha Qur'on havolalarini arabcha matni bilan chiqarish |
| `npm run count-mentions -- نوح` | Ismning Qur'ondagi zikr sonini sanash |
| `npm run hadith-show -- Buxoriy 3340` | Hadis matnini ochiq to'plamdan ko'rsatish |
| `npm run list-pending` | Tekshirilishi kerak joylar ro'yxati |
| `npm run verification-report` | `VERIFICATION.md` ni qayta yaratish |

## Hujjatlar

- [SOURCES.md](SOURCES.md) — Qur'on matni, tarjima, hadis raqamlash tizimlari va litsenziyalar
- [CONTRIBUTING.md](CONTRIBUTING.md) — ma'lumot qo'shish va belgilash qoidalari
- [VERIFICATION.md](VERIFICATION.md) — tekshiruv hisoboti va tekshirilmagan joylar
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — papka tuzilmasi va texnologiyalar
- [docs/TOPSHIRIQ.md](docs/TOPSHIRIQ.md) — dastlabki texnik topshiriq

## Litsenziyalar va manbalar

- Qur'on matni: [Tanzil Project](https://tanzil.net) — Usmoniy matn, CC BY 3.0 (o'zgartirilmagan holda).
- Shriftlar: Amiri, Scheherazade New — SIL Open Font License.
- Xarita asosi: Natural Earth — public domain.
- O'zbekcha oyat tarjimalari — loyihaning ishchi tarjimasi; mutaxassis tekshiruvidan o'tmagan.

Saytda payg'ambarlar, sahobalar va farishtalar hech qanday shaklda tasvirlanmaydi — faqat xattotlik,
geometrik naqsh va xaritalar ishlatiladi.
