# InVideo AI: rol va kreditni tejab ishlash tartibi

Manba: InVideo'ning rasmiy maslahatlari («How to Save Credits When Generating AI Videos», 2026-yil 27-iyul). InVideo hozir bitta ichki agent orqali turli modellar bilan ishlaydi (Seedance 2.0, Kling, Veo va boshqalar).

## Kreditni tejashning 5 qoidasi
1. **Avval rasm, keyin video.** Rasm generatsiyasi videodan ancha arzon. Qahramon, kiyim va muhitni rasm bosqichida to'liq hal qiling.
2. **Har bir rasmni 4 variantli to'r (grid) qilib so'rang**, eng yaxshisini tanlab "qulflang".
3. **Always Ask rejimini yoqing.** Agent har bir kredit sarflashdan oldin promptni ko'rsatadi, siz tasdiqlaysiz.
4. **Videoni 15 soniyalik bo'laklarda yarating**, butun videoni bir urinishda emas.
5. **Qimmat modelni faqat asosiy kadrlarga ishlating.** Umumiy plan va mahsulot kadri uchun yengilroq model yetadi.

Rasmiy hisob-kitobga ko'ra bitta yaroqli kadr uchun o'rtacha **3 marta** generatsiya kerak bo'ladi. Byudjetni shunga qarab rejalang: 1-qism uchun taxminan 9 kadr × 3 = **~27 video generatsiya**.

## 1-qadam. Rol: agentning birinchi xabari
Yangi loyiha oching va quyidagi matnni agentga **birinchi xabar** sifatida yuboring:

```
ROLE: You are the creative producer of "TIMUR — THE HONEST MERCHANT", a 3D animated
Instagram Reels series by the brand RUSTEM Expo. Season 1: "My Father's Advice".

CREDIT RULES (most important):
- Work in Always Ask mode. Before every paid generation, show me the exact prompt, model
  and attached references, and wait for my approval.
- Image-first: resolve characters, costumes, locations and composition with cheap image
  grids (4 options) before any video generation.
- Generate video in segments of max 15 seconds, one segment at a time.
- Use the premium model only for dialogue and emotional close-ups; use a lighter model
  for establishing shots and the product shot.
- If a scene is likely to fail or waste credits, warn me before generating and suggest
  a simpler version.
- Never regenerate a whole segment when only one shot is wrong.

FORMAT: vertical 9:16, 1080p, 45–60 seconds total, premium 3D cinematic animated film
look, warm golden light, brand colors deep green, gold and black. NO music, only natural
bazaar ambience. Dialogue is in Uzbek; keep my Uzbek lines exactly as written,
do not translate or rewrite them. No on-screen text unless I ask.

CHARACTERS (must look identical in every shot):
- TIMUR: 4-year-old Afghan boy, round childlike face, large expressive dark-brown eyes,
  calm natural expression, long black traditional Afghan tunic, red-and-white turban.
  Use the uploaded Timur image as the locked reference.
- FATHER: Afghan merchant in his late 30s, kind calm face, short neat black beard,
  dark-green long tunic with black vest, white turban, slow dignified movements.
- SETTING: small family dried-fruit shop in a traditional bazaar of Mazar-i-Sharif,
  wooden shelves, burlap sacks, brass bowls of raisins, almonds and pistachios,
  blue-tiled arches in the background.

STRICT CONTENT RULES:
- Never depict the Prophet Muhammad (peace be upon him) or any of his companions in any
  form. Religious lessons are narration only.
- Timur only helps in the shop under his father's supervision.

Confirm you understand, then wait for my first task. Do not generate anything yet.
```

## 2-qadam. Qahramonlarni qulflash (faqat rasm)
Timur avatarini yuklang, keyin yozing:
```
Create a character sheet for TIMUR from the uploaded reference as a 4-option image grid:
front view, 3/4 view, side view, full body. Keep the face, eyes, tunic and red-and-white
turban exactly as in the reference. Image only, no video.
```
Eng yaxshisini tanlang va yozing: `Lock option N as the TIMUR reference for all future shots.`

Keyin otasi uchun:
```
Create a character sheet for FATHER as a 4-option image grid, same 3D style as TIMUR:
front, 3/4, side, full body, plus one image of FATHER and TIMUR standing together.
Image only.
```
Va muhit uchun:
```
Create 4 options of the SETTING (family dried-fruit shop in Mazar-i-Sharif bazaar,
golden late-afternoon light), vertical 9:16, no characters. Image only.
```
Har birini `Lock option N as ...` deb qulflang.

## 3-qadam. Ssenariyni tekshirtirish (bepul)
`mavsum-1/01-otamning-birinchi-ogiti.md` faylidagi ssenariy jadvalini nusxalab yuboring va yozing:
```
Here is the full script of episode 1. Split it into 4 segments of max 15 seconds.
For each shot, give me the start-frame image prompt, the video prompt and the model you
recommend. Flag any shot likely to fail. Do not generate yet.
```

## 4-qadam. Har bir kadr uchun avval boshlang'ich rasm
```
Generate start-frame images for segment 1 (shots 1–3) as image grids, using the locked
TIMUR, FATHER and SETTING references.
```
Rasmlarni tasdiqlagandan keyingina videoga o'ting.

## 5-qadam. Videoni bo'laklab yaratish
| Bo'lak | Kadrlar | Soniya |
|---|---|---|
| 1 | 1, 2, 3 | 00–15 |
| 2 | 4, 5 | 15–30 |
| 3 | 6, 7 | 30–45 |
| 4 | 8, 9 | 45–58 |

```
Animate segment 1 from the approved start frames. Show me the prompt and model first.
```
Bitta kadr yomon chiqsa: `Regenerate only shot N, keep the rest.`

## 6-qadam. Ovoz va lab harakati
O'zbekcha nutqni AI modellar har doim to'g'ri talaffuz qilavermaydi. Shuning uchun:
- Ota va hikoyachi ovozini telefonga yozib oling yoki ElevenLabs'da yarating, keyin yuklang.
- Agentga yozing:
```
I uploaded the Uzbek voice files for shots 2, 4, 5, 6, 7 and 9. Lip-sync each character
to its audio file. If lip-sync with uploaded audio is not available, tell me before
spending credits.
```
> ⚠️ Yuklangan ovoz bilan lab moslash InVideo ichida ishlashi hali tekshirilmagan. Agent "mumkin emas" desa, lab moslash bosqichini Kling Lip Sync'da bajaring.

## 7-qadam. Yakuniy montaj
- Agentdan videoni yig'ishni so'rang: `Assemble all segments in order, add natural bazaar ambience only, no music.`
- Subtitrni `01-otamning-birinchi-ogiti.srt` faylidan qo'shing.
- Yakunida manba yozuvi, logo va «Davomi ertaga...» bo'lsin.
- Eksport: 1080×1920.

## Har qismdan keyin
Qancha kredit sarflanganini yozib boring (`mavsum-1/kreditlar.md`). 2–3 qismdan keyin bir soniya video necha kredit turishini bilib olasiz va keyingi qismlarni arzonroq qilasiz.
