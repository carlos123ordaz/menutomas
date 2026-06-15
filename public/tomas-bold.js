/* ============================================================
   TOMA'S — Home: menú, carrito, pedido por WhatsApp,
   countdown de promo, selector de categorías y carrusel de testimonios.
   Datos en window.TOMAS (tomas-data.js).
   ============================================================ */
(function () {
  "use strict";
  const { LOCATIONS, DISHES, CATEGORIES, TESTIMONIALS } = window.TOMAS;
  const byId = Object.fromEntries(DISHES.map((d) => [d.id, d]));

  /* ---------- Estado del carrito ---------- */
  const KEY = "tomas-cart-v1";
  let state = { items: {}, location: "miraflores" };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.items) state = s; } catch (e) {}
  Object.keys(state.items).forEach((id) => { if (!byId[id]) delete state.items[id]; });
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));
  const cartCount = () => Object.values(state.items).reduce((a, b) => a + b, 0);
  const cartTotal = () => Object.entries(state.items).reduce((s, [id, q]) => s + byId[id].price * q, 0);

  /* ---------- Render de platos ---------- */
  function stepperHTML(id) {
    const q = state.items[id] || 0;
    if (q === 0) return '<button class="add-btn" data-add="' + id + '">+ Agregar</button>';
    return '<div class="stepper">' +
      '<button class="step-btn minus" data-dec="' + id + '" aria-label="Quitar uno">−</button>' +
      '<span class="qty">' + q + '</span>' +
      '<button class="step-btn" data-inc="' + id + '" aria-label="Agregar uno">+</button></div>';
  }
  function dishCardHTML(d, compact) {
    const photo = d.img
      ? '<div class="dish-photo">' + (d.popular ? '<span class="badge-pop">★ Favorito</span>' : "") +
        '<img src="' + d.img + '" alt="' + d.name + '" loading="lazy"></div>'
      : "";
    const popInline = !d.img && d.popular ? ' <span class="badge-pop">★ Favorito</span>' : "";
    return '<div class="dish-card' + (compact ? " compact" : "") + '" data-dish="' + d.id + '">' + photo +
      '<div class="dish-body"><div class="dish-name">' + d.name + popInline + '</div>' +
      '<div class="dish-desc">' + d.desc + '</div>' +
      '<div class="dish-foot"><span class="dish-price">S/' + d.price + '</span>' +
      '<span class="dish-stepper" data-stepper="' + d.id + '">' + stepperHTML(d.id) + '</span></div></div></div>';
  }
  function renderMenus() {
    document.querySelectorAll("[data-cat-grid]").forEach((el) => {
      const cat = el.getAttribute("data-cat-grid");
      const compact = el.classList.contains("dish-list");
      el.innerHTML = DISHES.filter((d) => d.cat === cat).map((d) => dishCardHTML(d, compact)).join("");
    });
    refreshSelection();
  }
  function refreshSelection() {
    document.querySelectorAll(".dish-card").forEach((card) => {
      const id = card.getAttribute("data-dish");
      card.classList.toggle("selected", (state.items[id] || 0) > 0);
    });
  }
  function refreshStepper(id, bump) {
    document.querySelectorAll('[data-stepper="' + id + '"]').forEach((el) => {
      el.innerHTML = stepperHTML(id);
      if (bump) { const q = el.querySelector(".qty"); if (q) { q.classList.add("bump"); setTimeout(() => q.classList.remove("bump"), 320); } }
    });
  }

  /* ---------- Carrito / sheet ---------- */
  const cartBar = document.getElementById("cart-bar");
  function refreshCart() {
    const n = cartCount();
    document.body.classList.toggle("has-cart", n > 0);
    const dot = document.querySelector(".cart-dot");
    if (dot) dot.textContent = n;
    if (cartBar && n > 0) {
      cartBar.querySelector(".cart-count").textContent = n + (n === 1 ? " plato seleccionado" : " platos seleccionados");
      cartBar.querySelector(".cart-total").textContent = "S/" + cartTotal();
    } else if (n === 0) {
      document.body.classList.remove("sheet-open");
    }
    renderSheet();
    save();
  }
  function renderSheet() {
    const list = document.getElementById("sheet-items");
    if (!list) return;
    const entries = Object.entries(state.items);
    list.innerHTML = !entries.length
      ? '<div class="sheet-empty">Tu pedido está vacío. ¡Elige algo rico del menú!</div>'
      : entries.map(([id, q]) => {
          const d = byId[id];
          return '<div class="sheet-item"><div class="si-name">' + d.name + '<small>S/' + d.price + ' c/u</small></div>' +
            '<div class="stepper"><button class="step-btn minus" data-dec="' + id + '" aria-label="Quitar uno">−</button>' +
            '<span class="qty">' + q + '</span><button class="step-btn" data-inc="' + id + '" aria-label="Agregar uno">+</button></div>' +
            '<span class="si-price">S/' + d.price * q + '</span></div>';
        }).join("");
    const tot = document.getElementById("sheet-total");
    if (tot) tot.textContent = "S/" + cartTotal();
    document.querySelectorAll("[data-loc]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-loc") === state.location));
    const wa = document.getElementById("sheet-wa");
    if (wa) wa.href = waOrderURL();
  }

  /* ---------- WhatsApp ---------- */
  function waOrderURL() {
    const loc = LOCATIONS[state.location];
    const entries = Object.entries(state.items);
    let msg;
    if (entries.length) {
      const lines = entries.map(([id, q]) => { const d = byId[id]; return "• " + q + "× " + d.name + " — S/" + d.price * q; });
      msg = "Hola Toma's, quiero hacer un pedido:\n\n" + lines.join("\n") +
        "\n\nTotal: S/" + cartTotal() + "\nLocal: " + loc.name + "\n\n¿Me confirman para delivery o recojo?";
    } else {
      msg = "Hola Toma's, quiero pedir el menú del día. ¿Me envían la carta de hoy?";
    }
    return "https://wa.me/" + loc.phone + "?text=" + encodeURIComponent(msg);
  }
  function refreshStaticWaLinks() {
    document.querySelectorAll("[data-wa-generic]").forEach((a) => {
      const loc = LOCATIONS[a.getAttribute("data-wa-generic")] || LOCATIONS[state.location];
      a.href = "https://wa.me/" + loc.phone + "?text=" + encodeURIComponent("Hola Toma's, quiero pedir el menú del día. ¿Me envían la carta de hoy?");
    });
  }

  /* ---------- Mutaciones ---------- */
  function setQty(id, q) {
    const bump = q > (state.items[id] || 0);
    if (q <= 0) delete state.items[id]; else state.items[id] = q;
    refreshStepper(id, bump); refreshSelection(); refreshCart();
  }
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]"); if (add) return setQty(add.getAttribute("data-add"), 1);
    const inc = e.target.closest("[data-inc]"); if (inc) { const id = inc.getAttribute("data-inc"); return setQty(id, (state.items[id] || 0) + 1); }
    const dec = e.target.closest("[data-dec]"); if (dec) { const id = dec.getAttribute("data-dec"); return setQty(id, (state.items[id] || 0) - 1); }
    const locBtn = e.target.closest("[data-loc]"); if (locBtn) { state.location = locBtn.getAttribute("data-loc"); save(); renderSheet(); return; }
    if (e.target.closest("#cart-open")) { document.body.classList.add("sheet-open"); renderSheet(); return; }
    if (e.target.closest("[data-sheet-close]")) { document.body.classList.remove("sheet-open"); return; }
  });

  /* ---------- Tabs + selector de categorías ---------- */
  function scrollToCat(targetId) {
    const target = document.getElementById(targetId);
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 150, behavior: "smooth" });
  }
  const tabs = document.querySelectorAll(".cat-tab");
  tabs.forEach((t) => t.addEventListener("click", () => scrollToCat(t.getAttribute("data-target"))));
  document.querySelectorAll("[data-pick]").forEach((p) => p.addEventListener("click", () => scrollToCat(p.getAttribute("data-pick"))));

  const catSections = document.querySelectorAll(".menu-cat");
  if ("IntersectionObserver" in window && catSections.length && tabs.length) {
    const tabFor = {}; tabs.forEach((t) => (tabFor[t.getAttribute("data-target")] = t));
    const obs = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) { tabs.forEach((t) => t.classList.remove("active")); const t = tabFor[en.target.id]; if (t) t.classList.add("active"); } });
    }, { rootMargin: "-34% 0px -60% 0px" });
    catSections.forEach((s) => obs.observe(s));
  }

  /* ---------- Reveals ---------- */
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
  }

  /* ---------- Countdown (fin de la promo: próximo domingo 23:59) ---------- */
  (function countdown() {
    const root = document.getElementById("countdown");
    if (!root) return;
    function target() {
      const now = new Date();
      const t = new Date(now);
      const daysToSun = (7 - now.getDay()) % 7 || 7; // siempre hacia adelante
      t.setDate(now.getDate() + daysToSun); t.setHours(23, 59, 0, 0);
      return t;
    }
    let end = target();
    const cells = root.querySelectorAll(".cd-cell b");
    function tick() {
      let diff = Math.max(0, end - new Date());
      if (diff === 0) { end = target(); diff = end - new Date(); }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor(diff / 3600000) % 24;
      const m = Math.floor(diff / 60000) % 60;
      const s = Math.floor(diff / 1000) % 60;
      const vals = [d, h, m, s];
      cells.forEach((c, i) => (c.textContent = String(vals[i]).padStart(2, "0")));
    }
    tick(); setInterval(tick, 1000);
  })();

  /* ---------- Carrusel de testimonios ---------- */
  (function carousel() {
    const slides = document.querySelectorAll(".testi-slide");
    if (slides.length < 2) return;
    let i = 0, timer;
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("active", k === i));
    }
    function auto() { timer = setInterval(() => show(i + 1), 6000); }
    function reset() { clearInterval(timer); auto(); }
    const prev = document.querySelector(".testi-prev"), next = document.querySelector(".testi-next");
    if (prev) prev.addEventListener("click", () => { show(i - 1); reset(); });
    if (next) next.addEventListener("click", () => { show(i + 1); reset(); });
    show(0); auto();
  })();

  /* ---------- Back to top ---------- */
  const toTop = document.querySelector(".to-top");
  if (toTop) {
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 600), { passive: true });
  }

  /* ---------- Día dinámico ---------- */
  const dayEl = document.getElementById("menu-day");
  if (dayEl) { const day = new Date().toLocaleDateString("es-PE", { weekday: "long" }); dayEl.textContent = day.charAt(0).toUpperCase() + day.slice(1); }

  /* ---------- Init ---------- */
  renderMenus(); refreshCart(); refreshStaticWaLinks();
})();
