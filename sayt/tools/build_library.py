"""Kutubxona ma'lumotlarini tayyorlash.

Foydalanish:
  python3 -I build_library.py QURAN_JSON_DIST HADITH_DB OUT_DIR

QURAN_JSON_DIST : npm "quran-json@3.1.2" paketining dist/ papkasi (CC BY-SA 4.0, matn QuranEnc'dan)
HADITH_DB       : npm "hadith@1.3.0" paketining data/hadith.db fayli
OUT_DIR         : sayt/kutubxona/data

Natija .js fayllar: brauzer ularni <script> orqali yuklaydi (server shart emas).
"""
import json, os, sqlite3, sys

qdist, hdb, out = sys.argv[1:4]

def dump(path, cb, obj):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(f"{cb}({json.dumps(obj, ensure_ascii=False, separators=(',', ':'))});")

# ---- Qur'on ----
idx = json.load(open(os.path.join(qdist, "chapters/en/index.json"), encoding="utf-8"))
ru = {c["id"]: c for c in json.load(open(os.path.join(qdist, "chapters/ru/index.json"), encoding="utf-8"))}
tr = {c["id"]: c for c in json.load(open(os.path.join(qdist, "chapters/tr/index.json"), encoding="utf-8"))}
surahs = [{"n": c["id"], "ar": c["name"], "tl": c["transliteration"], "type": c["type"], "v": c["total_verses"],
           "t": {"en": c["translation"], "ru": ru[c["id"]]["translation"], "tr": tr[c["id"]]["translation"]}} for c in idx]
dump(os.path.join(out, "quran/index.js"), "QURAN_INDEX", surahs)
for n in range(1, 115):
    ch = json.load(open(os.path.join(qdist, f"chapters/{n}.json"), encoding="utf-8"))
    dump(os.path.join(out, f"quran/ar/{n}.js"), "QURAN_AR", {"n": n, "v": [v["text"] for v in ch["verses"]]})
    # Oyat tarjimalari (Tanzil: Kuliev, Saheeh International, Diyanet) mualliflik huquqi bilan himoyalangan,
    # tijoriy saytda ruxsatsiz joylanmaydi. Tarjima uchun o'quvchi quran.com'ga yo'naltiriladi.

# ---- Sahih al-Buxoriy (faqat arabcha matn) ----
db = sqlite3.connect(hdb)
books = db.execute("select id, display_number, title from book where collection_id=1 order by order_in_collection").fetchall()
bidx = []
for bid, num, title in books:
    rows = db.execute("select c4, c6, c7, c8, c13 from hadith_content where c1=1 and c2=? order by c5", (bid,)).fetchall()
    rows = [r for r in rows if (r[2] or "").strip()]
    if not rows:
        continue
    items = [{"no": r[0], "isnad": (r[1] or "").strip(), "matn": (r[2] or "").strip(), "post": (r[3] or "").strip(), "grade": (r[4] or "").strip()} for r in rows]
    dump(os.path.join(out, f"bukhari/{num}.js"), "BUKHARI_BOOK", {"book": num, "title": title.strip(), "h": items})
    bidx.append({"book": num, "title": title.strip(), "count": len(items), "first": items[0]["no"], "last": items[-1]["no"]})
dump(os.path.join(out, "bukhari/index.js"), "BUKHARI_INDEX", bidx)
print("surah:", len(surahs), "kitob:", len(bidx), "hadis:", sum(b["count"] for b in bidx))
