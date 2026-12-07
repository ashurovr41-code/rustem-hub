/* RUSTEM Expo — sayt mantiqi: til, katalog, yoqtirganlar, savat, buyurtma, B2B so'rov. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const t = k => RX.t(k);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const byId = id => PRODUCTS.find(p => p.id === id);
  const catBg = c => (CATEGORIES.find(x => x.id === c) || {}).bg || "#eee";
  const fmt = n => new Intl.NumberFormat(RX.lang === "ar" ? "ar" : RX.lang).format(n);

  let cart = load("rx_cart", {});
  let favs = new Set(load("rx_favs", []));
  const pending = {};
  let filter = { cat: "all", q: "" };
  Object.keys(cart).forEach(id => { if (!byId(id)) delete cart[id]; });
  [...favs].forEach(id => { if (!byId(id)) favs.delete(id); });

  /* ---------- Til ---------- */
  function setLang(code) {
    RX.applyLang(code);
    document.title = t("meta.title");
    $('meta[name="description"]').setAttribute("content", t("meta.desc"));
    RX.langMenu($("#langMenu"), pick);
    renderChips(); renderGrid(); renderContacts(); renderChannels(); renderCart(); renderFav();
  }
  function pick(code) { closeLang(); setLang(code); const u = new URL(location); u.searchParams.set("lang", code); history.replaceState(null, "", u); }
  const langBtn = $("#langBtn"), langMenu = $("#langMenu");
  function closeLang() { langMenu.classList.remove("open"); langBtn.setAttribute("aria-expanded", "false"); }
  langBtn.addEventListener("click", e => { e.stopPropagation(); const o = langMenu.classList.toggle("open"); langBtn.setAttribute("aria-expanded", o); });
  document.addEventListener("click", e => { if (!e.target.closest(".lang-wrap")) closeLang(); });

  /* ---------- Katalog ---------- */
  const thumb = (p, cls) => p.img
    ? `<div class="${cls}" style="background:${catBg(p.cat)}"><img src="${esc(p.img)}" alt="${esc(t("p." + p.id))}" loading="lazy" decoding="async"></div>`
    : `<div class="${cls}" style="background:${catBg(p.cat)}" aria-hidden="true"><span class="em">${p.emoji}</span></div>`;
  const priceHTML = p => p.price
    ? `<b>${fmt(p.price)} ${CONFIG.currency}</b><small>/ ${t("u." + p.unit)}</small>`
    : `<span class="ask">${t("cat.ask")}</span><small>${t("cat.unit")}: ${t("u." + p.unit)}</small>`;
  const heart = `<svg><use href="#i-heart"/></svg>`;

  function renderChips() {
    const cats = [{ id: "all" }, ...CATEGORIES];
    $("#chips").innerHTML = cats.map(c =>
      `<button class="chip" data-cat="${c.id}" aria-pressed="${filter.cat === c.id}">${t(c.id === "all" ? "cat.all" : "c." + c.id)}</button>`).join("");
  }
  function renderGrid() {
    const q = filter.q.trim().toLowerCase();
    const list = PRODUCTS.filter(p => (filter.cat === "all" || p.cat === filter.cat) &&
      (!q || [t("p." + p.id), t("p." + p.id + ".d"), I18N.uz["p." + p.id]].join(" ").toLowerCase().includes(q)));
    $("#grid").innerHTML = list.length ? list.map(p => `
      <article class="card">
        <div class="thumb" style="background:${catBg(p.cat)}">
          ${p.img ? `<img src="${esc(p.img)}" alt="${esc(t("p." + p.id))}" loading="lazy" decoding="async">` : `<span class="em" aria-hidden="true">${p.emoji}</span>`}
          <button class="fav ${favs.has(p.id) ? "on" : ""}" data-fav="${p.id}" aria-pressed="${favs.has(p.id)}" aria-label="${esc(t("nav.fav"))}">${heart}</button>
        </div>
        <div class="card-body">
          <span class="cat">${t("c." + p.cat)}</span>
          <h3>${esc(t("p." + p.id))}</h3>
          <p class="desc">${esc(t("p." + p.id + ".d"))}</p>
          <div class="price">${priceHTML(p)}</div>
          <div class="buy">
            <div class="qty">
              <button data-step="-1" data-id="${p.id}" aria-label="−">−</button>
              <input type="number" inputmode="numeric" min="1" value="${pending[p.id] || 1}" data-pq="${p.id}" aria-label="${esc(t("cat.unit"))}">
              <button data-step="1" data-id="${p.id}" aria-label="+">+</button>
            </div>
            <button class="btn ${cart[p.id] ? "btn-line" : "btn-green"}" data-add="${p.id}">${cart[p.id] ? "✓ " + t("cat.inCart") : t("cat.add")}</button>
          </div>
        </div>
      </article>`).join("") : `<div class="empty">${t("cat.empty")}</div>`;
  }

  /* ---------- Savat va yoqtirganlar ---------- */
  function counts() {
    const n = Object.keys(cart).length;
    $$('[data-badge="cart"]').forEach(b => { b.textContent = n; b.dataset.n = n; });
    $$('[data-badge="fav"]').forEach(b => { b.textContent = favs.size; b.dataset.n = favs.size; });
  }
  function persist() { save("rx_cart", cart); save("rx_favs", [...favs]); counts(); }

  const channels = () => [
    { k: "tg", cls: "btn-tg", label: "Telegram", ok: !!CONFIG.telegram, icon: "i-send" },
    { k: "wa", cls: "btn-wa", label: "WhatsApp", ok: !!CONFIG.whatsapp, icon: "i-chat" },
    { k: "mail", cls: "btn-mail", label: t("cart.email"), ok: !!CONFIG.email, icon: "i-mail" }
  ];
  const channelButtons = kind => channels().map(c =>
    `<button type="button" class="btn ${c.cls}" data-send="${c.k}" data-kind="${kind}" ${c.ok ? "" : `disabled title="${esc(t("t.notset"))}"`}>${c.label}</button>`).join("");

  function renderCart() {
    const ids = Object.keys(cart);
    if (!ids.length) {
      $("#cartBody").innerHTML = `<div class="drawer-empty"><div>🛍</div>${t("cart.empty")}</div>`;
      $("#cartFoot").innerHTML = `<button class="btn btn-green btn-block" data-goto="catalog">${t("cart.toCatalog")}</button>`;
      return;
    }
    const f = load("rx_form", {});
    let total = 0, allPriced = true;
    const rows = ids.map(id => {
      const p = byId(id), q = cart[id];
      if (p.price) total += p.price * q; else allPriced = false;
      return `<div class="line-item">
        ${thumb(p, "mini")}
        <div><h4>${esc(t("p." + id))}</h4><small>${p.price ? fmt(p.price) + " " + CONFIG.currency + " / " + t("u." + p.unit) : t("cat.ask")}</small><br>
          <button class="link-btn" data-rm="${id}">${t("cart.remove")}</button></div>
        <div class="qty">
          <button data-cstep="-1" data-id="${id}" aria-label="−">−</button>
          <input type="number" inputmode="numeric" min="1" value="${q}" data-cq="${id}" aria-label="${esc(t("u." + p.unit))}">
          <button data-cstep="1" data-id="${id}" aria-label="+">+</button>
        </div>
      </div>`;
    }).join("");
    const fld = (n, key, type = "text", req = true, ac = "") =>
      `<div class="field"><label for="o-${n}">${t(key)}${req ? " *" : ""}</label><input id="o-${n}" name="${n}" type="${type}" ${ac ? `autocomplete="${ac}"` : ""} ${req ? "required" : ""} value="${esc(f[n] || "")}"></div>`;
    $("#cartBody").innerHTML = rows + `
      <form id="orderForm" class="fields" style="margin-top:18px;grid-template-columns:1fr" novalidate>
        ${fld("name", "cart.name", "text", true, "name")}
        ${fld("phone", "cart.phone", "tel", true, "tel")}
        ${fld("addr", "cart.addr", "text", true, "street-address")}
        <div class="field"><label for="o-note">${t("cart.note")}</label><textarea id="o-note" name="note" rows="2" placeholder="${esc(t("cart.notePh"))}">${esc(f.note || "")}</textarea></div>
      </form>`;
    $("#cartFoot").innerHTML = `
      <div class="total"><span>${t("cart.total")}:</span><span>${total ? fmt(total) + " " + CONFIG.currency + (allPriced ? "" : " + …") : t("cat.ask")}</span></div>
      <div class="send-row">${channelButtons("order")}</div>
      <button class="btn btn-line btn-block" data-send="copy" data-kind="order" style="margin-top:8px">${t("cart.copy")}</button>
      <p class="small-note">${t("cart.noPay")}</p>`;
  }

  function renderFav() {
    const ids = [...favs];
    if (!ids.length) {
      $("#favBody").innerHTML = `<div class="drawer-empty"><div>♡</div>${t("fav.empty")}</div>`;
      $("#favFoot").innerHTML = ""; return;
    }
    $("#favBody").innerHTML = ids.map(id => { const p = byId(id); return `
      <div class="line-item">
        ${thumb(p, "mini")}
        <div><h4>${esc(t("p." + id))}</h4><small>${t("c." + p.cat)}</small><br><button class="link-btn" data-unfav="${id}">${t("fav.remove")}</button></div>
        <button class="btn ${cart[id] ? "btn-line" : "btn-green"}" style="min-height:40px;padding:0 14px;font-size:.84rem" data-add="${id}">${cart[id] ? "✓" : t("cat.add")}</button>
      </div>`; }).join("");
    $("#favFoot").innerHTML = `<button class="btn btn-gold btn-block" data-allfav>${t("fav.all")}</button>`;
  }

  /* ---------- Drawer ---------- */
  let lastFocus = null;
  function openDrawer(which) {
    closeDrawers(true);
    lastFocus = document.activeElement;
    which === "fav" ? renderFav() : renderCart();
    const d = $("#drawer-" + which);
    d.classList.add("show"); $("#overlay").classList.add("show");
    document.body.style.overflow = "hidden";
    setTimeout(() => d.querySelector("[data-close]").focus(), 50);
  }
  function closeDrawers(silent) {
    $$(".drawer").forEach(d => d.classList.remove("show"));
    $("#overlay").classList.remove("show");
    document.body.style.overflow = "";
    if (!silent && lastFocus) lastFocus.focus();
  }

  let tt;
  function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("show"), 2300); }

  function addToCart(id, qty) {
    cart[id] = (cart[id] || 0) + Math.max(1, qty | 0);
    persist(); renderGrid(); renderFav(); if ($("#drawer-cart").classList.contains("show")) renderCart();
    toast(`✓ ${t("p." + id)} — ${t("t.added")}`);
  }

  /* ---------- Buyurtma va B2B xabar ---------- */
  function saveOrderForm() { const f = $("#orderForm"); if (f) save("rx_form", Object.fromEntries(new FormData(f))); }
  function validate(form, phoneField) {
    let ok = true;
    $$("[required]", form).forEach(el => {
      const v = el.value.trim();
      const bad = !v || (el.name === phoneField && v.replace(/\D/g, "").length < 9);
      el.classList.toggle("err", bad); if (bad && ok) { ok = false; el.focus(); }
    });
    if (!ok) toast(t("t.fill"));
    return ok;
  }
  function orderText() {
    const form = $("#orderForm"); if (!validate(form, "phone")) return null;
    saveOrderForm();
    const d = Object.fromEntries(new FormData(form));
    // Buyurtma doim o'zbekcha nomlar bilan keladi: egasiga tushunarli bo'lsin
    const lines = Object.keys(cart).map((id, i) => `${i + 1}. ${I18N.uz["p." + id]} — ${cart[id]} ${I18N.uz["u." + byId(id).unit]}`);
    return [`🛍 ${t("order.head")}`, "", ...lines, "",
      `👤 ${d.name}`, `📞 ${d.phone}`, `📍 ${d.addr}`, d.note ? `📝 ${d.note}` : null, `🌐 ${RX.lang.toUpperCase()}`]
      .filter(x => x !== null).join("\n");
  }
  function rfqText() {
    const form = $("#rfqForm"); if (!validate(form, "")) return null;
    const d = Object.fromEntries(new FormData(form));
    return [`🤝 ${t("rfq.head")}`, "",
      `🏢 ${d.company}`, `🌍 ${d.country}`, `👤 ${d.person}`, `📞 ${d.contact}`,
      d.products ? `📦 ${d.products}` : null, d.volume ? `⚖️ ${d.volume}` : null, d.msg ? `📝 ${d.msg}` : null, `🌐 ${RX.lang.toUpperCase()}`]
      .filter(x => x !== null).join("\n");
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast(t("t.copied")); }
    catch (e) { window.prompt("", text); }
  }
  async function send(ch, kind) {
    const text = kind === "rfq" ? rfqText() : orderText();
    if (!text) return;
    const enc = encodeURIComponent(text);
    if (ch === "tg") { try { await navigator.clipboard.writeText(text); } catch (e) {} window.open(`https://t.me/${CONFIG.telegram}?text=${enc}`, "_blank", "noopener"); toast(t("t.copied")); }
    else if (ch === "wa") window.open(`https://wa.me/${CONFIG.whatsapp}?text=${enc}`, "_blank", "noopener");
    else if (ch === "mail") location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(kind === "rfq" ? t("rfq.head") : t("order.head"))}&body=${enc}`;
    else copy(text);
  }
  function renderChannels() {
    $$('[data-channels="rfq"]').forEach(el => {
      el.innerHTML = channelButtons("rfq");
    });
    const form = $("#rfqForm");
    let cp = $("#rfqCopy");
    if (!cp) { form.insertAdjacentHTML("beforeend", `<button type="button" id="rfqCopy" class="btn btn-line btn-block" data-send="copy" data-kind="rfq" style="margin-top:8px"></button>`); cp = $("#rfqCopy"); }
    cp.textContent = t("cart.copy");
  }

  /* ---------- Aloqa ---------- */
  function renderContacts() {
    const ic = id => `<span class="ic"><svg><use href="#${id}"/></svg></span>`;
    const addr = CONFIG.address[RX.lang] || CONFIG.address.uz;
    const items = [
      CONFIG.telegram && { i: "i-send", t: "Telegram", v: "@" + CONFIG.telegram, h: "https://t.me/" + CONFIG.telegram },
      CONFIG.whatsapp && { i: "i-chat", t: "WhatsApp", v: "+" + CONFIG.whatsapp, h: "https://wa.me/" + CONFIG.whatsapp },
      CONFIG.phone && { i: "i-phone", t: t("contact.phone"), v: CONFIG.phone, h: "tel:" + CONFIG.phone.replace(/\s/g, "") },
      CONFIG.email && { i: "i-mail", t: t("cart.email"), v: CONFIG.email, h: "mailto:" + CONFIG.email },
      { i: "i-insta", t: "Instagram", v: "RUSTEM Expo", h: CONFIG.instagram },
      { i: "i-pin", t: t("contact.address"), v: addr },
      { i: "i-clock", t: t("contact.hours"), v: CONFIG.hours }
    ].filter(Boolean);
    $("#contacts").innerHTML = items.map(x => x.h
      ? `<a class="contact" href="${esc(x.h)}" target="_blank" rel="noopener">${ic(x.i)}<span><b>${esc(x.t)}</b><span>${esc(x.v)}</span></span></a>`
      : `<div class="contact">${ic(x.i)}<span><b>${esc(x.t)}</b><span>${esc(x.v)}</span></span></div>`).join("");
    $("#igBtn").href = CONFIG.instagram;
  }

  /* ---------- Hodisalar ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest("button, a"); if (!b) return;
    const d = b.dataset;
    if (d.cat) { filter.cat = d.cat; renderChips(); renderGrid(); }
    else if (d.fav) {
      const on = !favs.has(d.fav); on ? favs.add(d.fav) : favs.delete(d.fav);
      persist(); renderGrid(); if (on) toast("♥ " + t("t.fav"));
      const nb = $(`[data-fav="${d.fav}"]`); if (nb) nb.classList.add("pulse");
    }
    else if (d.step) { const inp = $(`[data-pq="${d.id}"]`); inp.value = pending[d.id] = Math.max(1, (parseInt(inp.value) || 1) + +d.step); }
    else if (d.add) { const inp = $(`[data-pq="${d.add}"]`); addToCart(d.add, inp ? parseInt(inp.value) || 1 : 1); pending[d.add] = 1; }
    else if (d.cstep) { saveOrderForm(); cart[d.id] = Math.max(1, cart[d.id] + +d.cstep); persist(); renderCart(); }
    else if (d.rm) { saveOrderForm(); delete cart[d.rm]; persist(); renderCart(); renderGrid(); }
    else if (d.unfav) { favs.delete(d.unfav); persist(); renderFav(); renderGrid(); }
    else if ("allfav" in d) { favs.forEach(id => { if (!cart[id]) cart[id] = 1; }); persist(); renderGrid(); openDrawer("cart"); }
    else if (d.send) send(d.send, d.kind);
    else if (d.open) openDrawer(d.open);
    else if (d.goto) { closeDrawers(true); document.getElementById(d.goto).scrollIntoView({ behavior: "smooth" }); }
    else if ("close" in d) closeDrawers();
  });
  document.addEventListener("change", e => {
    const el = e.target;
    if (el.dataset.pq) el.value = pending[el.dataset.pq] = Math.max(1, parseInt(el.value) || 1);
    if (el.dataset.cq) { saveOrderForm(); cart[el.dataset.cq] = Math.max(1, parseInt(el.value) || 1); persist(); renderCart(); }
  });
  document.addEventListener("input", e => { if (e.target.closest("form")) { e.target.classList.remove("err"); if (e.target.closest("#orderForm")) saveOrderForm(); } });
  $("#q").addEventListener("input", e => { filter.q = e.target.value; renderGrid(); });
  $("#overlay").addEventListener("click", () => closeDrawers());
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeDrawers(); closeLang(); } });

  /* Telefonda pastki panelni pastga surib yopish */
  $$(".drawer").forEach(d => {
    let y0 = null;
    d.querySelector(".drawer-head").addEventListener("touchstart", e => { y0 = e.touches[0].clientY; }, { passive: true });
    d.querySelector(".drawer-head").addEventListener("touchend", e => { if (y0 !== null && e.changedTouches[0].clientY - y0 > 60) closeDrawers(); y0 = null; });
  });

  /* ---------- Menyu holati va animatsiyalar ---------- */
  const topbar = $("#topbar");
  const onScroll = () => topbar.classList.toggle("solid", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const sections = ["home", "about", "catalog", "partners", "contact"].map(id => document.getElementById(id));
  const ioNav = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const id = en.target.id;
      $$(".menu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
      $$(".tabbar [data-tab]").forEach(a => a.classList.toggle("active", a.dataset.tab === id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => s && ioNav.observe(s));

  const reveal = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); reveal.unobserve(x.target); } }), { threshold: 0.12 });
  $$(".reveal").forEach(el => reveal.observe(el));

  function countUp() {
    const vals = { products: PRODUCTS.length, cats: CATEGORIES.length, langs: CONFIG.languagesServed };
    $$("[data-count]").forEach(el => {
      const end = vals[el.dataset.count], t0 = performance.now();
      const step = now => { const k = Math.min(1, (now - t0) / 1400); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }

  /* ---------- Boshlash ---------- */
  $("#yr").textContent = new Date().getFullYear();
  setLang(RX.getLang());
  counts();
  setTimeout(countUp, 600);
})();
