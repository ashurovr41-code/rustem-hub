# 1-qismni haqiqiy 3D multfilmga aylantirish: amaliy yo'l

## Asosiy qaror: InVideo o'rniga Kling + haqiqiy ovoz

InVideo AI asosan stok videolar va diktor ovozi bilan ishlaydi. Bu serialga kerak bo'lgan ikki narsani ta'minlashi qiyin:
1. bir xil 3D qahramonni har kadrda saqlash;
2. o'zbekcha dialogda lab harakatining ovozga mos kelishi.

Oldingi urinishlarda video fayli qaytmagan. Shuning uchun asosiy vosita sifatida **Kling AI** tavsiya etiladi: unda reference rasm, image-to-video va Lip Sync bir joyda bor.

## Vositalar va narx (2026-yil noyabr holati, to'lovdan oldin saytdan tekshiring)

| Vazifa | Vosita | Narx |
|---|---|---|
| Ssenariy, prompt, manba | Claude | mavjud |
| Kadrlar va animatsiya, lip sync | Kling AI | Standard: birinchi oy $6.99, keyin $8.80, oyiga 660 kredit. Pro: birinchi oy $25.99, keyin $32.56, oyiga 3000 kredit |
| Ovoz | Telefon diktofoni (tavsiya) yoki ElevenLabs (o'zbek tilini qo'llaydi) | bepul yoki arzon tarif |
| Montaj, subtitr, tovushlar | CapCut | bepul versiya yetadi |
| Instagramga rejalashtirish | Meta Business Suite | bepul |

Kling'da bir klip necha kredit turishi model, sifat va davomiylikka bog'liq. Shuning uchun avval **Standard tarifda 1-qismni sinab ko'ring** va real sarfni yozib qo'ying. Kunlik 30 qism uchun Pro tarif kerak bo'lishi ehtimoli bor. Bu taxmin, sinovdan keyin aniqlashtiriladi.

**Birinchi oy byudjeti: taxminan $7–26.**

## Ovoz bo'yicha tavsiya
AI bola ovozlari o'zbek tilida hali tabiiy chiqmaydi. Eng arzon va eng sifatli yo'l:
- **Ota va hikoyachi:** sokin ovozli kattalarni telefonga yozib olish (jim xonada, 20 sm masofadan).
- **Timur:** bola ovozi (ota-onaning yozma roziligi bilan) yoki kattalar ovozini ElevenLabs Voice Changer orqali bolanikiga o'xshatish.
- Har bir replika alohida faylga yoziladi: `k2-mijoz.m4a`, `k5-timur.m4a` va hokazo.

## Ish tartibi (1-qism, taxminan 3 soat; keyingi qismlarga 1–1,5 soat)

**1-qadam. Kadrlar (Kling Image)**
- Timur avatarini reference qilib yuklang.
- `mavsum-1/01-...md` dagi 9 ta prompt bo'yicha 9 ta boshlang'ich kadr yarating.
- **Otaning avatari:** 4-kadrni birinchi qiling. Eng yaxshi chiqqan rasmni otaning doimiy reference'i sifatida saqlang.

**2-qadam. Animatsiya (Kling Image-to-Video)**
- Har bir boshlang'ich kadrni 5 yoki 10 soniyalik klipga aylantiring.
- Har kadrdan 2 tadan variant oling va yaxshisini tanlang.

**3-qadam. Ovoz va lip sync**
- Ovozlarni yozing (yuqoriga qarang).
- Dialogli kadrlarga (2, 4, 5, 6, 7, 9) Kling Lip Sync orqali ovoz faylini ulang.

**4-qadam. Montaj (CapCut)**
- Kliplarni ssenariy tartibida joylang va soniyalar bo'yicha qisqartiring.
- `01-otamning-birinchi-ogiti.srt` faylini subtitr sifatida import qiling. O'zbekcha avtosubtitrga ishonmang.
- Tabiiy bozor tovushlarini qo'shing. Musiqa qo'shilmaydi.
- 7-kadrga manba yozuvini, 8-kadrga logoni, oxiriga «Davomi ertaga...» yozuvini qo'ying.
- Eksport: 1080×1920, 30 fps.

**5-qadam. Sifat nazorati (12:00)**
- Timurning salla va kiyimi har kadrda bir xilmi?
- Lab harakati ovozga mosmi?
- Manba to'g'ri yozilganmi?
- Ekranda ortiqcha yoki noto'g'ri yozuv yo'qmi?

**6-qadam. Nashr (19:00)**
- Meta Business Suite'da Reels sifatida rejalashtiring.
- Tavsif va hashtaglarni qism faylidan nusxalang.

## Avtomatlashtirish: hozir nima haqiqatda mumkin
| Qism | Avtomatlashtirish |
|---|---|
| Ssenariy, prompt, tavsif, SRT | ✅ To'liq: Claude har kuni ertalab tayyorlashi va shu repozitoriyaga yozishi mumkin (rejalashtirilgan vazifa). |
| Video generatsiyasi | ⚠️ Yarim avtomatik. To'liq avtomatlashtirish uchun Kling API kerak, u alohida pullik va dasturlashni talab qiladi. Qahramon izchilligini baribir odam tekshirishi kerak. |
| Instagram nashri | ✅ Meta Business Suite rejalashtirish orqali (odam yuklaydi, vaqtida o'zi chiqadi). |

## Tavsiya etilgan reja
1. **1-hafta:** 1–3-qismlarni qo'lda tayyorlash va real xarajat hamda vaqtni o'lchash.
2. **Doim 3 qism oldindan tayyor turishi kerak.** Video o'sha kunning o'zida yasalmasin, aks holda bitta muammo butun jadvalni buzadi.
3. Jarayon barqaror bo'lguncha haftasiga 3 marta nashr qiling, keyin kundalikka o'ting.
4. Shundan keyin Kling API orqali avtomatlashtirish masalasi ko'riladi.
