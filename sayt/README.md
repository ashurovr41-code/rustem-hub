# RUSTEM Expo sayti — 1-bosqich (Vitrina)

Serversiz statik sayt. Istalgan bepul hostingda ishlaydi (GitHub Pages, Cloudflare Pages, Netlify).

## Tuzilishi
| Fayl | Vazifasi |
|---|---|
| `index.html` | Bosh sahifa: Biz haqimizda, Katalog, Buyurtma tartibi, Hamkorlik (B2B), Aloqa |
| `kutubxona/` | Sokin xona: Qur'oni Karim, Sahih al-Buxoriy, rasmiy kutubxonalarga havolalar |
| `assets/js/config.js` | **Egasi shu yerni o'zgartiradi:** aloqa ma'lumotlari, mahsulotlar, sotuv narxlari |
| `assets/js/i18n.js` | 5 til matnlari (uz, ru, en, tr, ar) |
| `assets/js/app.js` | Katalog, yoqtirganlar, savat, buyurtma va B2B so'rov |
| `assets/js/hero.js` | Bosh ekrandagi oltin zarrachalar effekti |
| `assets/js/library.js` | Kutubxona o'quvchisi |
| `tools/build_library.py` | Kutubxona ma'lumotlarini qayta yaratish skripti |

## Egasi uchun: nimani qayerda o'zgartirish
1. **Aloqa:** `assets/js/config.js` faylining boshidagi `telegram`, `whatsapp`, `phone`, `email`, `instagram`, `address` maydonlari. Bu maydonlar to'ldirilmaguncha savat va B2B formadagi tugmalar o'chiq turadi.
2. **Narx:** mahsulotning `price: null` qiymatini sotuv narxiga almashtiring, masalan `price: 85000`. **Zavod narxi va marja bu faylga yozilmaydi:** fayl ochiq, uni har kim ko'ra oladi.
3. **Rasm:** rasmni `assets/img/products/` papkasiga qo'ying va mahsulotning `img` maydoniga yo'lini yozing.
4. **Tarjima tekshirilgach:** `assets/js/i18n.js` dagi `REVIEWED` ro'yxatiga til kodini qo'shing. Shunda «AI tarjima» belgisi yo'qoladi.

## Kompyuterda ochib ko'rish
`index.html` faylini brauzerda ikki marta bosib ochish kifoya.

## Manbalar va litsenziyalar
- Qur'on matni: QuranEnc (Noble Qur'an Encyclopedia), npm `quran-json@3.1.2`, CC BY-SA 4.0. Matn o'zgartirilmagan.
- Sahih al-Buxoriy arabcha matni: npm `hadith@1.3.0` (sunnah.com ma'lumotlari). Raqamlash Fath al-Boriy (Fuod Abdulboqiy) tizimida, 1–7563.
- Qur'on tilovati: mp3quran.net (Mishari Rashid al-Afasi), saytga yuklanmaydi, tinglash paytida ulanadi.
