/* Kutubxona — «Sokin xona».
   Qoidalar: Qur'on matni o'zgartirilmaydi; har bir hadisda to'plam va raqam ko'rsatiladi;
   reklama, savat va narx yo'q; audio faqat foydalanuvchi bosganda yoqiladi. */
(function () {
  const L = {
    uz: { back: "← Bosh sahifa", eyebrow: "Sokin xona", title: "Kutubxona", lead: "Savdo shovqinidan bir lahza uzoqlashing. O'qing, tinglang, qalbingiz taskin topsin.",
      quran: "Qur'oni Karim", quranD: "114 sura · arabcha matn · tilovat", bukhari: "Sahih al-Buxoriy", bukhariD: "97 kitob · arabcha matn · hadis raqamlari bilan", other: "Boshqa kitoblar", otherD: "Rasmiy elektron kutubxonalar",
      open: "Ochish →", cont: "Davom ettirish:", search: "Qidirish…", surah: "Sura", verses: "oyat", meccan: "Makkiy", medinan: "Madaniy", book: "Kitob", hadiths: "hadis",
      listen: "Tilovatni tinglash", pause: "To'xtatish", translation: "Tarjimasi (quran.com)", prev: "Oldingi", next: "Keyingi",
      audioNote: "Qori: Mishari Rashid al-Afasi. Audio mp3quran.net saytidan yuklanadi.", audioErr: "Audio yuklanmadi. Internet aloqasini tekshiring.",
      ref: "Sahih al-Buxoriy", numSys: "Raqamlash: Fath al-Boriy (Muhammad Fuod Abdulboqiy)", grade: "Daraja", trLink: "Tarjimasi: sunnah.com", more: "Yana ko'rsatish", loading: "Yuklanmoqda…",
      ext1: "O'zbekiston musulmonlari idorasi", ext1d: "muslim.uz — rasmiy sayt", ext2: "O'zbekiston Milliy kutubxonasi", ext2d: "natlib.uz — elektron kutubxona", ext3: "ZiyoNET", ext3d: "ziyonet.uz — ta'lim portali kutubxonasi",
      srcQuran: "Qur'on matni: QuranEnc (Noble Qur'an Encyclopedia), Uthmoniy rasm, o'zgartirilmagan holda (CC BY-SA 4.0).",
      srcHadith: "Sahih al-Buxoriy arabcha matni: sunnah.com ma'lumotlari asosida. Hadis raqamlari Fath al-Boriy (Fuod Abdulboqiy) tizimida.",
      noAds: "Bu xonada reklama yo'q.", loadErr: "Ma'lumot yuklanmadi. Sahifani yangilang." },
    ru: { back: "← На главную", eyebrow: "Тихая комната", title: "Библиотека", lead: "Отвлекитесь на миг от торгового шума. Читайте, слушайте — пусть сердце обретёт покой.",
      quran: "Священный Коран", quranD: "114 сур · арабский текст · чтение", bukhari: "Сахих аль-Бухари", bukhariD: "97 книг · арабский текст · с номерами хадисов", other: "Другие книги", otherD: "Официальные электронные библиотеки",
      open: "Открыть →", cont: "Продолжить:", search: "Поиск…", surah: "Сура", verses: "аятов", meccan: "Мекканская", medinan: "Мединская", book: "Книга", hadiths: "хадисов",
      listen: "Слушать чтение", pause: "Пауза", translation: "Перевод (quran.com)", prev: "Предыдущая", next: "Следующая",
      audioNote: "Чтец: Мишари Рашид аль-Афаси. Аудио загружается с mp3quran.net.", audioErr: "Аудио не загрузилось. Проверьте интернет.",
      ref: "Сахих аль-Бухари", numSys: "Нумерация: Фатх аль-Бари (Мухаммад Фуад Абдульбаки)", grade: "Степень", trLink: "Перевод: sunnah.com", more: "Показать ещё", loading: "Загрузка…",
      ext1: "Управление мусульман Узбекистана", ext1d: "muslim.uz — официальный сайт", ext2: "Национальная библиотека Узбекистана", ext2d: "natlib.uz — электронная библиотека", ext3: "ZiyoNET", ext3d: "ziyonet.uz — образовательный портал",
      srcQuran: "Текст Корана: QuranEnc (Noble Qur'an Encyclopedia), усманский шрифт, без изменений (CC BY-SA 4.0).",
      srcHadith: "Арабский текст Сахих аль-Бухари: по данным sunnah.com. Нумерация хадисов — Фатх аль-Бари (Фуад Абдульбаки).",
      noAds: "В этой комнате нет рекламы.", loadErr: "Не удалось загрузить данные. Обновите страницу." },
    en: { back: "← Home", eyebrow: "The quiet room", title: "Library", lead: "Step away from the noise of trade for a moment. Read, listen, and let your heart find peace.",
      quran: "The Holy Qur'an", quranD: "114 surahs · Arabic text · recitation", bukhari: "Sahih al-Bukhari", bukhariD: "97 books · Arabic text · with hadith numbers", other: "Other books", otherD: "Official digital libraries",
      open: "Open →", cont: "Continue:", search: "Search…", surah: "Surah", verses: "verses", meccan: "Meccan", medinan: "Medinan", book: "Book", hadiths: "hadiths",
      listen: "Listen to recitation", pause: "Pause", translation: "Translation (quran.com)", prev: "Previous", next: "Next",
      audioNote: "Reciter: Mishary Rashid Alafasy. Audio is streamed from mp3quran.net.", audioErr: "Audio failed to load. Please check your connection.",
      ref: "Sahih al-Bukhari", numSys: "Numbering: Fath al-Bari (Muhammad Fuad Abd al-Baqi)", grade: "Grade", trLink: "Translation: sunnah.com", more: "Show more", loading: "Loading…",
      ext1: "Muslim Board of Uzbekistan", ext1d: "muslim.uz — official website", ext2: "National Library of Uzbekistan", ext2d: "natlib.uz — digital library", ext3: "ZiyoNET", ext3d: "ziyonet.uz — educational portal",
      srcQuran: "Qur'an text: QuranEnc (Noble Qur'an Encyclopedia), Uthmani script, unmodified (CC BY-SA 4.0).",
      srcHadith: "Arabic text of Sahih al-Bukhari: based on sunnah.com data. Hadith numbers follow Fath al-Bari (Fuad Abd al-Baqi).",
      noAds: "There are no ads in this room.", loadErr: "Could not load the data. Please refresh the page." },
    tr: { back: "← Ana sayfa", eyebrow: "Sessiz oda", title: "Kütüphane", lead: "Ticaretin gürültüsünden bir an uzaklaşın. Okuyun, dinleyin; kalbiniz huzur bulsun.",
      quran: "Kur'an-ı Kerim", quranD: "114 sure · Arapça metin · tilavet", bukhari: "Sahih-i Buhari", bukhariD: "97 kitap · Arapça metin · hadis numaralarıyla", other: "Diğer kitaplar", otherD: "Resmî dijital kütüphaneler",
      open: "Aç →", cont: "Devam et:", search: "Ara…", surah: "Sure", verses: "ayet", meccan: "Mekki", medinan: "Medeni", book: "Kitap", hadiths: "hadis",
      listen: "Tilaveti dinle", pause: "Durdur", translation: "Meal (quran.com)", prev: "Önceki", next: "Sonraki",
      audioNote: "Kari: Mişari Raşid el-Afasi. Ses mp3quran.net'ten yüklenir.", audioErr: "Ses yüklenemedi. İnternet bağlantınızı kontrol edin.",
      ref: "Sahih-i Buhari", numSys: "Numaralandırma: Fethu'l-Bari (Muhammed Fuad Abdülbaki)", grade: "Derece", trLink: "Tercüme: sunnah.com", more: "Daha fazla göster", loading: "Yükleniyor…",
      ext1: "Özbekistan Müslümanları İdaresi", ext1d: "muslim.uz — resmî site", ext2: "Özbekistan Millî Kütüphanesi", ext2d: "natlib.uz — dijital kütüphane", ext3: "ZiyoNET", ext3d: "ziyonet.uz — eğitim portalı",
      srcQuran: "Kur'an metni: QuranEnc (Noble Qur'an Encyclopedia), Osmanî hat, değiştirilmeden (CC BY-SA 4.0).",
      srcHadith: "Sahih-i Buhari Arapça metni: sunnah.com verilerine dayanır. Hadis numaraları Fethu'l-Bari (Fuad Abdülbaki) sistemindedir.",
      noAds: "Bu odada reklam yoktur.", loadErr: "Veriler yüklenemedi. Sayfayı yenileyin." },
    ar: { back: "→ الرئيسية", eyebrow: "الغرفة الهادئة", title: "المكتبة", lead: "ابتعد لحظة عن ضجيج التجارة. اقرأ واستمع، لتطمئن نفسك.",
      quran: "القرآن الكريم", quranD: "114 سورة · النص العربي · التلاوة", bukhari: "صحيح البخاري", bukhariD: "97 كتابًا · النص العربي · بأرقام الأحاديث", other: "كتب أخرى", otherD: "مكتبات إلكترونية رسمية",
      open: "افتح ←", cont: "متابعة:", search: "بحث…", surah: "سورة", verses: "آية", meccan: "مكية", medinan: "مدنية", book: "كتاب", hadiths: "حديثًا",
      listen: "استمع إلى التلاوة", pause: "إيقاف", translation: "الترجمات (quran.com)", prev: "السابقة", next: "التالية",
      audioNote: "القارئ: مشاري راشد العفاسي. يُحمَّل الصوت من mp3quran.net.", audioErr: "تعذّر تحميل الصوت. تحقق من الاتصال.",
      ref: "صحيح البخاري", numSys: "الترقيم: فتح الباري (محمد فؤاد عبد الباقي)", grade: "الدرجة", trLink: "الترجمة: sunnah.com", more: "عرض المزيد", loading: "جارٍ التحميل…",
      ext1: "الإدارة الدينية لمسلمي أوزبكستان", ext1d: "muslim.uz — الموقع الرسمي", ext2: "المكتبة الوطنية في أوزبكستان", ext2d: "natlib.uz — مكتبة إلكترونية", ext3: "ZiyoNET", ext3d: "ziyonet.uz — بوابة تعليمية",
      srcQuran: "نص القرآن: موسوعة القرآن الكريم (QuranEnc)، بالرسم العثماني دون تعديل (CC BY-SA 4.0).",
      srcHadith: "النص العربي لصحيح البخاري: استنادًا إلى بيانات sunnah.com. ترقيم الأحاديث وفق فتح الباري (فؤاد عبد الباقي).",
      noAds: "لا إعلانات في هذه الغرفة.", loadErr: "تعذّر تحميل البيانات. يرجى تحديث الصفحة." }
  };
  const $ = s => document.querySelector(s);
  const view = $("#view");
  const l = k => (L[RX.lang] || L.uz)[k] || L.uz[k];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const arNum = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

  /* --- Ma'lumotni <script> orqali yuklash (server shart emas) --- */
  const cache = {};
  function loadData(path, cbName) {
    if (cache[path]) return Promise.resolve(cache[path]);
    return new Promise((res, rej) => {
      window[cbName] = data => { cache[path] = data; res(data); };
      const s = document.createElement("script");
      s.src = "data/" + path + ".js"; s.onerror = rej;
      s.onload = () => s.remove();
      document.head.appendChild(s);
    });
  }

  /* --- Sozlamalar: shrift, tema, til --- */
  let font = store.get("lib_font", 0);
  function applyFont() {
    const ar = 1.9 + font * 0.2, tr = 1.02 + font * 0.06;
    document.documentElement.style.setProperty("--ar-size", ar + "rem");
    document.documentElement.style.setProperty("--tr-size", tr + "rem");
  }
  document.querySelectorAll("[data-font]").forEach(b => b.addEventListener("click", () => { font = Math.max(-2, Math.min(4, font + +b.dataset.font)); store.set("lib_font", font); applyFont(); }));
  let theme = store.get("lib_theme", "night");
  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    $("#themeBtn use").setAttribute("href", theme === "night" ? "#i-sun" : "#i-moon");
    document.querySelector('meta[name="theme-color"]').content = theme === "night" ? "#0A1F18" : "#F7F1E3";
  }
  $("#themeBtn").addEventListener("click", () => { theme = theme === "night" ? "day" : "night"; store.set("lib_theme", theme); applyTheme(); });

  const langBtn = $("#langBtn"), langMenu = $("#langMenu");
  function setLang(code) {
    RX.applyLang(code);
    document.querySelectorAll("[data-l]").forEach(el => el.textContent = l(el.dataset.l));
    document.title = l("title") + " — RUSTEM Expo";
    RX.langMenu(langMenu, c => { langMenu.classList.remove("open"); setLang(c); });
    route();
  }
  langBtn.addEventListener("click", e => { e.stopPropagation(); langBtn.setAttribute("aria-expanded", langMenu.classList.toggle("open")); });
  document.addEventListener("click", e => { if (!e.target.closest(".lang-wrap")) langMenu.classList.remove("open"); });

  /* --- Audio --- */
  const player = $("#player");
  let playingSurah = null;
  const pad3 = n => String(n).padStart(3, "0");
  function toggleAudio(n) {
    if (playingSurah === n && !player.paused) { player.pause(); return; }
    if (playingSurah !== n) { player.src = `https://server8.mp3quran.net/afs/${pad3(n)}.mp3`; playingSurah = n; }
    player.play().catch(() => showAudioErr());
  }
  function syncAudioBtn() {
    const b = $("#audioBtn"); if (!b) return;
    const on = !player.paused && playingSurah === +b.dataset.n;
    b.setAttribute("aria-pressed", on);
    b.innerHTML = `<svg><use href="#${on ? "i-pause" : "i-play"}"/></svg>${on ? l("pause") : l("listen")}`;
  }
  function showAudioErr() { const n = $("#audioNote"); if (n) n.textContent = l("audioErr"); }
  ["play", "pause", "ended"].forEach(ev => player.addEventListener(ev, syncAudioBtn));
  player.addEventListener("error", () => { showAudioErr(); syncAudioBtn(); });

  /* --- Sahifalar --- */
  function home() {
    const last = store.get("lib_last", null);
    view.innerHTML = `
      <section class="welcome fade-in">
        <svg class="arch" viewBox="0 0 180 200" aria-hidden="true">
          <path d="M10 196V90a80 80 0 0 1 160 0v106" fill="none" stroke="url(#gGold)" stroke-width="2.5"/>
          <path d="M30 196V96a60 60 0 0 1 120 0v100" fill="none" stroke="#C9A14A" stroke-width="1" opacity=".6"/>
          <g class="lamp"><path d="M90 30v26" stroke="#C9A14A" stroke-width="1.5"/><path d="M78 56h24l-4 16H82z" fill="#E3C27A"/><circle cx="90" cy="78" r="28" fill="#F3D58C" opacity=".16"/></g>
          <path d="M62 160c10-12 22-12 28 0 6-12 18-12 28 0v12H62z" fill="none" stroke="#C9A14A"/>
        </svg>
        <div class="eyebrow">${l("eyebrow")}</div>
        <h1>${l("title")}</h1>
        <p>${l("lead")}</p>
        <div class="basmala" lang="ar">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>
      </section>
      ${last ? `<div class="continue fade-in"><span>${l("cont")} <b>${esc(last.label)}</b></span><a href="${esc(last.href)}">${l("open")}</a></div>` : ""}
      <section class="shelf fade-in">
        <a class="book" href="#/quran"><span class="ar" lang="ar">القرآن الكريم</span><h2>${l("quran")}</h2><p>${l("quranD")}</p><span class="go">${l("open")}</span></a>
        <a class="book" href="#/bukhari"><span class="ar" lang="ar">صحيح البخاري</span><h2>${l("bukhari")}</h2><p>${l("bukhariD")}</p><span class="go">${l("open")}</span></a>
        <a class="book" href="#/other"><span class="ar" lang="ar">المكتبة</span><h2>${l("other")}</h2><p>${l("otherD")}</p><span class="go">${l("open")}</span></a>
      </section>`;
  }

  async function quranList() {
    view.innerHTML = `<div class="loading">${l("loading")}</div>`;
    const idx = await loadData("quran/index", "QURAN_INDEX");
    const name = s => (s.t[RX.lang] && RX.lang !== "en" ? s.t[RX.lang] : s.tl);
    view.innerHTML = `
      <div class="view-head fade-in">
        <div class="crumbs"><a href="#/">${l("title")}</a> / ${l("quran")}</div>
        <h1>${l("quran")}</h1>
        <input class="search" id="qs" type="search" placeholder="${l("search")}" aria-label="${l("search")}">
      </div>
      <div class="list fade-in" id="sl"></div>`;
    const draw = q => {
      q = (q || "").toLowerCase();
      $("#sl").innerHTML = idx.filter(s => !q || String(s.n) === q || (s.tl + " " + s.ar + " " + Object.values(s.t).join(" ")).toLowerCase().includes(q))
        .map(s => `<a class="item" href="#/quran/${s.n}"><span class="num">${s.n}</span>
          <span class="nm"><b>${esc(s.tl)}</b><small>${esc(name(s) === s.tl ? s.t.en : name(s))} · ${s.v} ${l("verses")} · ${l(s.type)}</small></span>
          <span class="ar" lang="ar">${s.ar}</span></a>`).join("");
    };
    draw(); $("#qs").addEventListener("input", e => draw(e.target.value.trim()));
  }

  async function surah(n) {
    view.innerHTML = `<div class="loading">${l("loading")}</div>`;
    const [idx, data] = await Promise.all([loadData("quran/index", "QURAN_INDEX"), loadData("quran/ar/" + n, "QURAN_AR")]);
    const s = idx[n - 1], prev = idx[n - 2], next = idx[n];
    store.set("lib_last", { href: "#/quran/" + n, label: `${l("surah")} ${n}. ${s.tl}` });
    const showBasmala = n !== 1 && n !== 9;
    view.innerHTML = `
      <div class="reader-head fade-in">
        <div class="crumbs"><a href="#/">${l("title")}</a> / <a href="#/quran">${l("quran")}</a></div>
        <div class="ar" lang="ar">سُورَةُ ${s.ar}</div>
        <h1>${n}. ${esc(s.tl)}</h1>
        <p>${s.v} ${l("verses")} · ${l(s.type)}</p>
      </div>
      <div class="controls">
        <button class="pill" id="audioBtn" data-n="${n}" aria-pressed="false"></button>
        <a class="pill" href="https://quran.com/${n}" target="_blank" rel="noopener">${l("translation")} ↗</a>
        <div class="audio-note" id="audioNote">${l("audioNote")}</div>
      </div>
      ${showBasmala ? `<div class="basmala" lang="ar" style="text-align:center">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>` : ""}
      <div class="verses fade-in">
        ${data.v.map((v, i) => `<div class="verse" id="v${i + 1}"><p class="ar" lang="ar">${esc(v)} <span class="ayah-no">${arNum(i + 1)}</span></p></div>`).join("")}
      </div>
      <nav class="pager">
        ${prev ? `<a href="#/quran/${prev.n}"><small>${l("prev")}</small>${prev.n}. ${esc(prev.tl)}</a>` : "<span></span>"}
        ${next ? `<a class="next" href="#/quran/${next.n}"><small>${l("next")}</small>${next.n}. ${esc(next.tl)}</a>` : "<span></span>"}
      </nav>`;
    $("#audioBtn").addEventListener("click", () => toggleAudio(n));
    syncAudioBtn();
  }

  async function bukhariList() {
    view.innerHTML = `<div class="loading">${l("loading")}</div>`;
    const idx = await loadData("bukhari/index", "BUKHARI_INDEX");
    view.innerHTML = `
      <div class="view-head fade-in">
        <div class="crumbs"><a href="#/">${l("title")}</a> / ${l("bukhari")}</div>
        <h1>${l("bukhari")}</h1>
        <p class="crumbs">${l("numSys")}</p>
        <input class="search" id="bs" type="search" inputmode="numeric" placeholder="${l("search")} (№)" aria-label="${l("search")}">
      </div>
      <div class="list fade-in" id="bl"></div>`;
    const draw = q => {
      const num = parseInt(q);
      $("#bl").innerHTML = idx.filter(b => !q || (num ? (num >= parseInt(b.first) && num <= parseInt(b.last)) || num === b.book : b.title.includes(q)))
        .map(b => `<a class="item" href="#/bukhari/${b.book}${num && num !== b.book ? "/" + num : ""}"><span class="num">${b.book}</span>
          <span class="nm"><b>${l("book")} ${b.book}</b><small>№ ${b.first}–${b.last} · ${b.count} ${l("hadiths")}</small></span>
          <span class="ar" lang="ar">${esc(b.title)}</span></a>`).join("");
    };
    draw(); $("#bs").addEventListener("input", e => draw(e.target.value.trim()));
  }

  async function bukhariBook(book, focus) {
    view.innerHTML = `<div class="loading">${l("loading")}</div>`;
    const [idx, data] = await Promise.all([loadData("bukhari/index", "BUKHARI_INDEX"), loadData("bukhari/" + book, "BUKHARI_BOOK")]);
    const pos = idx.findIndex(b => b.book === book), prev = idx[pos - 1], next = idx[pos + 1];
    store.set("lib_last", { href: "#/bukhari/" + book, label: `${l("bukhari")}, ${l("book")} ${book}` });
    const PAGE = 25;
    let shown = 0;
    const focusIdx = focus ? data.h.findIndex(h => h.no.split(",").map(x => parseInt(x)).includes(focus)) : -1;
    view.innerHTML = `
      <div class="reader-head fade-in">
        <div class="crumbs"><a href="#/">${l("title")}</a> / <a href="#/bukhari">${l("bukhari")}</a></div>
        <div class="ar" lang="ar" style="font-family:Amiri,serif">${esc(data.title)}</div>
        <h1>${l("book")} ${book}</h1>
        <p>${data.h.length} ${l("hadiths")} · ${l("numSys")}</p>
      </div>
      <div id="hl" class="verses"></div>
      <button class="pill more" id="moreBtn">${l("more")}</button>
      <nav class="pager">
        ${prev ? `<a href="#/bukhari/${prev.book}"><small>${l("prev")}</small>${l("book")} ${prev.book}</a>` : "<span></span>"}
        ${next ? `<a class="next" href="#/bukhari/${next.book}"><small>${l("next")}</small>${l("book")} ${next.book}</a>` : "<span></span>"}
      </nav>`;
    const card = h => {
      const first = h.no.split(",")[0].trim();
      return `<article class="hadith" id="h${first}">
        <header><span class="ref">${l("ref")}, № ${esc(h.no)}</span>${h.grade ? `<span class="grade" title="${l("grade")}" lang="ar">${esc(h.grade)}</span>` : ""}</header>
        ${h.isnad ? `<p class="isnad" lang="ar">${esc(h.isnad)}</p>` : ""}
        <p class="matn" lang="ar">${esc(h.matn)}</p>
        ${h.post ? `<p class="post" lang="ar">${esc(h.post)}</p>` : ""}
        <footer><a href="https://sunnah.com/bukhari:${encodeURIComponent(first)}" target="_blank" rel="noopener">${l("trLink")} ↗</a></footer>
      </article>`;
    };
    const more = (upto) => {
      const end = Math.min(data.h.length, Math.max(shown + PAGE, upto || 0));
      $("#hl").insertAdjacentHTML("beforeend", data.h.slice(shown, end).map(card).join(""));
      shown = end; $("#moreBtn").hidden = shown >= data.h.length;
    };
    $("#moreBtn").addEventListener("click", () => more());
    if (focusIdx >= 0) { more(focusIdx + 1); const el = $("#hl").children[focusIdx]; if (el) el.scrollIntoView({ block: "start" }); }
    else more();
  }

  function other() {
    view.innerHTML = `
      <div class="view-head fade-in">
        <div class="crumbs"><a href="#/">${l("title")}</a> / ${l("other")}</div>
        <h1>${l("other")}</h1>
      </div>
      <div class="ext fade-in">
        <a href="https://muslim.uz" target="_blank" rel="noopener"><span><b>${l("ext1")}</b><small>${l("ext1d")}</small></span><span class="arrow">↗</span></a>
        <a href="https://natlib.uz" target="_blank" rel="noopener"><span><b>${l("ext2")}</b><small>${l("ext2d")}</small></span><span class="arrow">↗</span></a>
        <a href="https://ziyonet.uz" target="_blank" rel="noopener"><span><b>${l("ext3")}</b><small>${l("ext3d")}</small></span><span class="arrow">↗</span></a>
      </div>`;
  }

  function route() {
    const parts = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean);
    window.scrollTo(0, 0);
    const fail = () => { view.innerHTML = `<div class="loading">${l("loadErr")}</div>`; };
    if (parts[0] === "quran" && parts[1]) { const n = +parts[1]; if (n >= 1 && n <= 114) surah(n).catch(fail); else quranList().catch(fail); }
    else if (parts[0] === "quran") quranList().catch(fail);
    else if (parts[0] === "bukhari" && parts[1]) bukhariBook(+parts[1], parts[2] ? +parts[2] : 0).catch(fail);
    else if (parts[0] === "bukhari") bukhariList().catch(fail);
    else if (parts[0] === "other") other();
    else home();
  }
  addEventListener("hashchange", route);

  applyFont(); applyTheme();
  setLang(RX.getLang());
})();
