/* =========================================================
   RUSTEM Expo — SOZLAMALAR VA KATALOG
   Egasi faqat shu faylni o'zgartiradi.
   DIQQAT: zavod narxi va marja bu yerga HECH QACHON yozilmaydi.
   Bu fayl ochiq: uni har bir tashrif buyuruvchi ko'ra oladi.
   Bu yerga faqat SOTUV narxi yoziladi (2-bosqichda boshqaruv paneli hisoblaydi).
   ========================================================= */
window.CONFIG = {
  telegram: "",          // masalan: "rustem_expo"  (@ belgisiz)
  whatsapp: "",          // masalan: "998901234567" (faqat raqam)
  phone: "",             // masalan: "+998 90 123 45 67"
  email: "",             // masalan: "info@rustemexpo.com"
  instagram: "https://www.instagram.com/",
  address: { uz: "Manzil tez orada qo'shiladi", ru: "Адрес будет добавлен", en: "Address coming soon", tr: "Adres yakında eklenecek", ar: "سيُضاف العنوان قريبًا" },
  hours: "09:00–20:00",
  currency: "UZS",
  languagesServed: 5     // tillar soni (bosh sahifadagi raqam)
};

window.CATEGORIES = [
  { id: "dried", bg: "#F1E2C2" },
  { id: "nuts",  bg: "#EADBC3" },
  { id: "spice", bg: "#F3D7C6" },
  { id: "honey", bg: "#F5E4AE" },
  { id: "fresh", bg: "#F0D2D0" },
  { id: "craft", bg: "#DCE6DF" }
];

/* price: null — «Narxi kelishiladi». Sotuv narxini raqam bilan yozing, masalan 85000.
   img: "assets/img/products/mayiz.webp" — rasm bo'lmasa emoji ko'rinadi.
   featured: true — bosh sahifada ko'rinadi. */
window.PRODUCTS = [
  { id: "mayiz",   cat: "dried", unit: "kg",  emoji: "🍇", price: null, img: "", featured: true },
  { id: "turshak", cat: "dried", unit: "kg",  emoji: "🍑", price: null, img: "" },
  { id: "anjir",   cat: "dried", unit: "kg",  emoji: "🟤", price: null, img: "" },
  { id: "mix",     cat: "dried", unit: "set", emoji: "🎁", price: null, img: "", featured: true },
  { id: "bodom",   cat: "nuts",  unit: "kg",  emoji: "🌰", price: null, img: "", featured: true },
  { id: "pista",   cat: "nuts",  unit: "kg",  emoji: "🥜", price: null, img: "", featured: true },
  { id: "yongoq",  cat: "nuts",  unit: "kg",  emoji: "🫘", price: null, img: "" },
  { id: "zafaron", cat: "spice", unit: "g",   emoji: "🌸", price: null, img: "", featured: true },
  { id: "choy",    cat: "spice", unit: "kg",  emoji: "🍵", price: null, img: "" },
  { id: "asal",    cat: "honey", unit: "kg",  emoji: "🍯", price: null, img: "", featured: true },
  { id: "anor",    cat: "fresh", unit: "kg",  emoji: "🍎", price: null, img: "" },
  { id: "uzum",    cat: "fresh", unit: "kg",  emoji: "🍇", price: null, img: "" },
  { id: "gilam",   cat: "craft", unit: "pc",  emoji: "🧶", price: null, img: "" },
  { id: "mato",    cat: "craft", unit: "m",   emoji: "🧵", price: null, img: "" },
  { id: "kiyim",   cat: "craft", unit: "pc",  emoji: "👘", price: null, img: "" }
];
