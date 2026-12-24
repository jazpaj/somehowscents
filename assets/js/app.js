/* =========================================================
   SOMEHOW SCENTS — core app (layout, cart, rendering)
   ========================================================= */
(function () {
  const C = window.SH_CONFIG;
  const P = window.SH_PRODUCTS;
  const byId = Object.fromEntries(P.map((p) => [p.id, p]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const money = (n) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: C.currency }).format(n);
  const shortName = (p) => p.name.replace(/^Somehow\s+/i, "");
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- Tracking hook (Meta / TikTok / GA) ---------------- */
  function track(event, data = {}) {
    // Privacy Policy promise: no ad events for browsers sending Global Privacy Control
    if (navigator.globalPrivacyControl) return;
    try {
      if (window.fbq) window.fbq("track", event, data);
      if (window.ttq) window.ttq.track(event, data);
      if (window.gtag) window.gtag("event", event, data);
    } catch (e) {}
  }

  /* ---------------- Icons ---------------- */
  const I = (d, extra = "") => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const ICON = {
    truck: I('<path d="M2 6h11v9H2zM13 9h4l3 3v3h-7"/><circle cx="6" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>'),
    star: I('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
    shield: I('<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
    diamond: I('<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 18 3-18M6 3l3 6M18 3l-3 6"/>'),
    flask: I('<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 001.3 2h12.4a1.5 1.5 0 001.3-2L14 9V3"/><path d="M7 15h10"/>'),
    plane: I('<path d="M10.5 13.5L3 11l1.5-1.5 8 1 4-4.5c1-1 2.8-1.6 3.5-.9s.1 2.5-.9 3.5l-4.5 4 1 8L14 22l-2.5-7.5"/>'),
    search: I('<circle cx="10.5" cy="10.5" r="6.25"/><path d="M15.2 15.2L20.5 20.5"/>'),
    user: I('<circle cx="12" cy="8.25" r="3.75"/><path d="M4.75 20.25c.9-3.6 3.75-5.75 7.25-5.75s6.35 2.15 7.25 5.75"/>'),
    bag: I('<path d="M5.25 8.25h13.5l-.95 11.6a1.5 1.5 0 01-1.5 1.4H7.7a1.5 1.5 0 01-1.5-1.4z"/><path d="M9 10.5V6.75a3 3 0 016 0v3.75"/>'),
    arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    chevron: I('<path d="M6 9l6 6 6-6"/>'),
    refresh: I('<path d="M20 11a8 8 0 00-14.3-4.3L4 9M4 4v5h5M4 13a8 8 0 0014.3 4.3L20 15M20 20v-5h-5"/>'),
    lock: I('<rect x="4" y="10" width="16" height="11" rx="1.5"/><path d="M8 10V7a4 4 0 018 0v3M12 14v3"/>'),
    close: I('<path d="M6 6l12 12M18 6L6 18"/>'),
    instagram: I('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>'),
    facebook: I('<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z"/>'),
    tiktok: I('<path d="M14 3v11.5a3.5 3.5 0 11-3.5-3.5M14 3c.5 2.8 2.3 4.5 5 4.8"/>'),
    youtube: I('<rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>'),
  };

  /* ---------------- Bottle illustration ----------------
     Square luxury flacon. opts.label: true (full print) | false (monogram)  */
  let uid = 0;
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  };
  function bottle(p, opts = {}) {
    if (p.image && !opts.svg)
      return `<img class="bottle-img ${opts.cls || ""}" src="${p.image}" alt="${esc(p.name)}" loading="lazy" decoding="async" />`;
    const id = "b" + uid++;
    const [l1, l2] = p.palette;
    const gold = (p.cap || (p.gender === "women" ? "gold" : "black")) === "gold";
    const dark = lum(l1) < 0.55;
    const ink = dark ? "#d9c8a7" : "#484442";
    const sub = dark ? "rgba(217,200,167,.75)" : "rgba(72,68,66,.75)";
    const name = shortName(p).toUpperCase();
    const fs = Math.min(10.5, 86 / (name.length * 0.74));
    const full = opts.label !== false;
    const capStops = gold
      ? `<stop offset="0" stop-color="#59554f"/><stop offset=".3" stop-color="#ccb689"/><stop offset=".55" stop-color="#e9d9b8"/><stop offset=".8" stop-color="#a9905e"/><stop offset="1" stop-color="#4d4a45"/>`
      : `<stop offset="0" stop-color="#050505"/><stop offset=".35" stop-color="#2b2b2b"/><stop offset=".6" stop-color="#3d3d3d"/><stop offset="1" stop-color="#050505"/>`;
    const text = full
      ? `<text x="60" y="80" text-anchor="middle" font-family="Bodoni Moda, Didot, Georgia, serif" font-size="6" fill="${sub}">Somehow Scents™</text>
         <text x="60" y="103" text-anchor="middle" font-family="Bodoni Moda, Didot, Georgia, serif" font-size="9.5" letter-spacing="1.2" fill="${ink}">SOMEHOW</text>
         <text x="60" y="116" text-anchor="middle" font-family="Bodoni Moda, Didot, Georgia, serif" font-size="${fs.toFixed(1)}" letter-spacing="1" fill="${ink}">${esc(name)}</text>
         <text x="60" y="140" text-anchor="middle" font-family="Jost, Arial, sans-serif" font-size="3.8" letter-spacing="1.3" fill="${sub}">EAU DE PARFUM</text>
         <text x="60" y="147" text-anchor="middle" font-family="Jost, Arial, sans-serif" font-size="3.6" letter-spacing="1" fill="${sub}">30 mL</text>`
      : `<text x="60" y="98" text-anchor="middle" font-family="Jost, Arial, sans-serif" font-size="4" letter-spacing="1.5" fill="${sub}">S</text>
         <text x="60" y="117" text-anchor="middle" font-family="Bodoni Moda, Didot, Georgia, serif" font-size="20" fill="${ink}">S</text>
         <text x="60" y="140" text-anchor="middle" font-family="Jost, Arial, sans-serif" font-size="3.4" letter-spacing="1.2" fill="${sub}">${esc(name)}</text>`;
    return `
<svg class="${opts.cls || ""}" viewBox="0 0 120 166" role="img" aria-label="${esc(p.name)} bottle" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${l1}"/><stop offset="1" stop-color="${l2}"/></linearGradient>
    <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".35"/><stop offset=".12" stop-color="#ffffff" stop-opacity=".08"/>
      <stop offset=".85" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".22"/>
    </linearGradient>
    <linearGradient id="${id}c" x1="0" y1="0" x2="1" y2="0">${capStops}</linearGradient>
  </defs>
  <rect x="30" y="2" width="60" height="42" rx="2.5" fill="url(#${id}c)"/>
  <rect x="30" y="2" width="60" height="2" fill="#ffffff" opacity="${gold ? ".35" : ".12"}"/>
  <rect x="38" y="44" width="44" height="6" fill="${gold ? "#7d683d" : "#111111"}"/>
  <rect x="38" y="48.6" width="44" height=".8" fill="#bca578" opacity=".7"/>
  <rect x="5" y="50" width="110" height="114" rx="8" fill="url(#${id}l)"/>
  <rect x="5" y="50" width="110" height="114" rx="8" fill="url(#${id}s)"/>
  <rect x="13" y="58" width="94" height="98" rx="3" fill="none" stroke="#ffffff" stroke-opacity="${dark ? ".1" : ".45"}"/>
  <rect x="5.5" y="50.5" width="109" height="113" rx="7.5" fill="none" stroke="${dark ? "#000000" : "#ffffff"}" stroke-opacity=".25"/>
  <rect x="9" y="55" width="4" height="104" rx="2" fill="#ffffff" opacity="${dark ? ".12" : ".4"}"/>
  ${text}
</svg>`;
  }

  /* ---------------- Cart ---------------- */
  const KEY = "sh_cart_v1";
  const cart = {
    items: [],
    load() {
      try { this.items = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { this.items = []; }
      // drop anything that no longer exists in the catalog
      this.items = this.items.filter((i) =>
        i.type === "bundle" ? i.picks.every((id) => byId[id]) : byId[i.id]
      );
    },
    save() {
      localStorage.setItem(KEY, JSON.stringify(this.items));
      renderCartUI();
    },
    addSingle(id, sizeId, qty = 1) {
      const size = C.sizes.find((s) => s.id === sizeId) || C.sizes[0];
      const key = `${id}|${size.id}`;
      const found = this.items.find((i) => i.key === key);
      if (found) found.qty += qty;
      else this.items.push({ key, type: "single", id, size: size.id, unit: size.price, qty });
      this.save();
      track("AddToCart", { content_ids: [id], content_type: "product", value: size.price * qty, currency: C.currency });
    },
    addBundle(picks) {
      const sorted = [...picks].sort();
      const key = "five|" + sorted.join(",");
      const found = this.items.find((i) => i.key === key);
      if (found) found.qty += 1;
      else this.items.push({ key, type: "bundle", picks: sorted, unit: C.offer.price, qty: 1 });
      this.save();
      track("AddToCart", { content_ids: ["somehow-five"], content_type: "product_group", value: C.offer.price, currency: C.currency });
    },
    setQty(key, qty) {
      const it = this.items.find((i) => i.key === key);
      if (!it) return;
      it.qty = Math.max(0, qty);
      if (!it.qty) this.items = this.items.filter((i) => i.key !== key);
      this.save();
    },
    remove(key) { this.items = this.items.filter((i) => i.key !== key); this.save(); },
    count() { return this.items.reduce((n, i) => n + i.qty, 0); },
    subtotal() { return this.items.reduce((n, i) => n + i.unit * i.qty, 0); },
    shipping() {
      const s = this.subtotal();
      return s === 0 || s >= C.freeShippingThreshold ? 0 : C.flatShipping;
    },
  };

  function lineItemHTML(i) {
    if (i.type === "bundle") {
      const counts = {};
      i.picks.forEach((id) => (counts[id] = (counts[id] || 0) + 1));
      const list = Object.entries(counts)
        .map(([id, n]) => `${esc(shortName(byId[id]))}${n > 1 ? " ×" + n : ""}`)
        .join(", ");
      return `
      <div class="line-item">
        <div class="li-thumb bundle">${i.picks.map((id) => bottle(byId[id], { label: false })).join("")}</div>
        <div>
          <div class="li-name">${esc(C.offer.name)}</div>
          <div class="li-meta">5 × ${C.offer.size} — ${list}</div>
          <div class="qty qty--sm">
            <button aria-label="Decrease quantity of ${esc(C.offer.name)}" data-qty="${i.key}" data-d="-1">−</button><span>${i.qty}</span>
            <button aria-label="Increase quantity of ${esc(C.offer.name)}" data-qty="${i.key}" data-d="1">+</button>
          </div>
          <button class="li-remove" data-remove="${i.key}" aria-label="Remove ${esc(C.offer.name)} from bag">Remove</button>
        </div>
        <div class="li-price">${money(i.unit * i.qty)}</div>
      </div>`;
    }
    const p = byId[i.id];
    const size = C.sizes.find((s) => s.id === i.size);
    return `
      <div class="line-item">
        <a class="li-thumb" href="product.html?id=${p.id}">${bottle(p, { label: false })}</a>
        <div>
          <a class="li-name" href="product.html?id=${p.id}">${esc(p.name)}</a>
          <div class="li-meta">Eau de Parfum · ${size.label}</div>
          <div class="qty qty--sm">
            <button aria-label="Decrease quantity of ${esc(p.name)} ${size.label}" data-qty="${i.key}" data-d="-1">−</button><span>${i.qty}</span>
            <button aria-label="Increase quantity of ${esc(p.name)} ${size.label}" data-qty="${i.key}" data-d="1">+</button>
          </div>
          <button class="li-remove" data-remove="${i.key}" aria-label="Remove ${esc(p.name)} ${size.label} from bag">Remove</button>
        </div>
        <div class="li-price">${money(i.unit * i.qty)}</div>
      </div>`;
  }

  function shipProgressHTML() {
    const s = cart.subtotal();
    const left = Math.max(0, C.freeShippingThreshold - s);
    const pct = Math.min(100, (s / C.freeShippingThreshold) * 100);
    return `<div class="ship-progress">${
      left > 0 ? `You’re <strong>${money(left)}</strong> away from free shipping.` : `You’ve unlocked <strong>free shipping</strong>.`
    }</div><div class="ship-bar"><i style="width:${pct}%"></i></div>`;
  }

  function totalsHTML() {
    const ship = cart.shipping();
    return `<div class="totals">
      <div><span>Subtotal</span><span>${money(cart.subtotal())}</span></div>
      <div><span>Shipping</span><span>${ship ? money(ship) : "Free"}</span></div>
      <div class="small"><span>Taxes calculated at checkout</span><span></span></div>
      <div class="grand"><span>Total</span><span>${money(cart.subtotal() + ship)}</span></div>
    </div>`;
  }

  function emptyHTML() {
    return `<div class="empty"><h3>Your bag is empty</h3>
      <p>Not sure where to start? Build your own set of five.</p>
      <a class="btn btn--block" href="offer.html">Pick Your 5 — ${money(C.offer.price)}</a></div>`;
  }

  function renderCartUI() {
    $$(".cart-count").forEach((el) => { const n = cart.count(); el.textContent = n; el.hidden = !n; });
    const body = $(".drawer-body");
    const foot = $(".drawer-foot");
    if (body) {
      if (!cart.items.length) { body.innerHTML = emptyHTML(); foot.style.display = "none"; }
      else {
        body.innerHTML = shipProgressHTML() + cart.items.map(lineItemHTML).join("");
        foot.style.display = "";
        foot.querySelector(".totals-slot").innerHTML = totalsHTML();
      }
    }
    // full cart page
    const page = $("#cart-page");
    if (page) {
      // Keep the layout in place and switch between it and the empty state,
      // so the page recovers if items are added again without a reload.
      const layout = page.querySelector(".cart-page");
      let empty = page.querySelector(".cart-empty");
      if (!empty) { empty = document.createElement("div"); empty.className = "cart-empty"; layout.after(empty); }
      const has = cart.items.length > 0;
      layout.hidden = !has; empty.hidden = has;
      if (has) {
        $("#cart-lines").innerHTML = shipProgressHTML() + cart.items.map(lineItemHTML).join("");
        $("#cart-summary-totals").innerHTML = totalsHTML();
      } else empty.innerHTML = emptyHTML();
    }
  }

  function checkout() {
    if (!cart.items.length) return;
    window.location.href = "checkout.html"; // InitiateCheckout fires on the checkout page
  }

  /* ---------------- Drawer + toast ---------------- */
  function openDrawer() { document.body.classList.add("drawer-open"); renderCartUI(); }
  function closeDrawer() { document.body.classList.remove("drawer-open"); }
  let toastT;
  function toast(msg) {
    const t = $(".toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("show"), 2400);
  }

  /* ---------------- Layout: header + footer ---------------- */
  const logo = (cls = "") => `<a class="logo ${cls}" href="index.html" aria-label="Somehow Scents home"><img class="logo-mark" src="somehowscents-assets/logo/logo-mark.webp" alt="" width="171" height="240" /><img class="logo-word" src="somehowscents-assets/logo/logo-wordmark.webp?v=2" alt="Somehow Scents" width="854" height="110" /></a>`;

  function header(variant) {
    const here = location.pathname.split("/").pop() || "index.html";
    // A product page belongs to its collection, so Women/Men stay highlighted there.
    const pid = here === "product.html" ? new URLSearchParams(location.search).get("id") : null;
    const section = pid ? `${(byId[pid] || P[0]).gender}.html` : here;
    const cur = (f) => (here === f ? ' aria-current="page"' : section === f ? ' aria-current="true"' : "");
    const dd = (g) => `<div class="dd">${P.filter((p) => p.gender === g)
      .map((p) => `<a href="product.html?id=${p.id}"${p.id === pid ? ' aria-current="page"' : ""}>${bottle(p, { label: false })}<span>${esc(p.name)}<small>${esc(p.family)}</small></span></a>`).join("")}
      <a class="dd-all" href="${g}.html">Shop all ${g === "women" ? "women’s" : "men’s"} ${ICON.arrow}</a></div>`;
    return `
    <div class="announce">
      <div class="wrap announce-inner">
        <span>${ICON.truck} Free Shipping on Orders $${C.freeShippingThreshold}+</span>
        <span class="sep"></span>
        <a href="offer.html">${ICON.star} Choose Any 5 × 30ml for ${money(C.offer.price)}</a>
        <span class="sep"></span>
        <span>${ICON.shield} 30-Day Scent Guarantee</span>
      </div>
    </div>
    <header class="site-header site-header--dark">
      <div class="wrap bar">
        <button class="menu-toggle" aria-label="Menu" aria-expanded="false"><span></span></button>
        ${logo()}
        <nav class="nav" aria-label="Main">
          <div class="nav-item"><a href="women.html"${cur("women.html")}>Women ${ICON.chevron}</a>${dd("women")}</div>
          <div class="nav-item"><a href="men.html"${cur("men.html")}>Men ${ICON.chevron}</a>${dd("men")}</div>
          <a href="offer.html"${cur("offer.html")}>Build Your Set</a>
          <a href="about.html"${cur("about.html")}>About</a>
          <a href="contact.html"${cur("contact.html")}>Contact</a>
        </nav>
        <div class="header-actions">
          <button class="icon-btn" data-search aria-label="Search">${ICON.search}</button>
          <a class="icon-btn hide-sm" href="contact.html" aria-label="Order help">${ICON.user}</a>
          <button class="icon-btn cart-btn" data-open-cart aria-label="Open bag">${ICON.bag}<span class="cart-count" hidden>0</span></button>
        </div>
      </div>
      <div class="search-panel" id="search-panel">
        <div class="wrap">
          <input type="search" id="search-input" placeholder="Search scents, notes or moods — e.g. vanilla, fresh, rose" aria-label="Search fragrances" />
          <div class="search-results" id="search-results"></div>
        </div>
      </div>
      <nav class="mobile-nav" aria-label="Mobile">
        <a href="offer.html" class="mn-offer"${cur("offer.html")}>Build Your Set — ${money(C.offer.price)}</a>
        <a href="women.html"${cur("women.html")}>Women</a>
        <a href="men.html"${cur("men.html")}>Men</a>
        <a href="about.html"${cur("about.html")}>About</a>
        <a href="faq.html"${cur("faq.html")}>FAQ</a>
        <a href="contact.html"${cur("contact.html")}>Contact</a>
      </nav>
    </header>`;
  }

  function footer() {
    const y = new Date().getFullYear();
    const s = C.social || {};
    return `
    <footer class="site-footer">
      <svg class="foot-shape" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 34 C 90 4, 330 0, 560 62 L 880 62 C 1110 0, 1350 4, 1440 34 L1440 90 L0 90Z" fill="#171615"/>
      </svg>
      <div class="wrap foot-main">
        <div class="foot-brand">
          <a class="foot-logo" href="index.html"><img src="somehowscents-assets/logo/logo-full.webp?v=2" alt="Somehow Scents" width="744" height="481" loading="lazy" /></a>
          <p>Luxury fragrances for everyday moments and lasting impressions.</p>
          <div class="socials">
            <a href="${s.instagram}" aria-label="Somehow Scents on Instagram" target="_blank" rel="noopener">${ICON.instagram}</a>
          </div>
        </div>
        <div class="foot-dome" aria-hidden="true">
          <svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMax meet">
            <defs>
              <linearGradient id="domeSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#968564"/><stop offset=".45" stop-color="#55514e"/><stop offset="1" stop-color="#222120"/></linearGradient>
              <linearGradient id="domeFade" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#171615" stop-opacity="0"/><stop offset="1" stop-color="#171615" stop-opacity=".95"/></linearGradient>
              <clipPath id="domeClip"><path d="M0 230 L0 200 A200 200 0 0 1 400 200 L400 230Z"/></clipPath>
            </defs>
            <g clip-path="url(#domeClip)">
              <rect width="400" height="230" fill="url(#domeSky)"/>
              <path d="M0 138 L30 122 L58 130 L96 100 L130 122 L168 96 L205 116 L240 104 L282 126 L320 98 L360 118 L400 108 L400 230 L0 230Z" fill="#72654c" opacity=".75"/><path d="M0 150 L40 134 L78 144 L120 120 L165 140 L205 126 L250 144 L292 124 L335 138 L372 128 L400 136 L400 230 L0 230Z" fill="#474441" opacity=".9"/>
              <path d="M0 168 L55 150 L110 162 L170 142 L230 160 L290 146 L350 162 L400 152 L400 230 L0 230Z" fill="#312f2d"/>
              <rect width="400" height="230" fill="url(#domeFade)"/>
            </g>
            <path d="M1 230 L1 200 A199 199 0 0 1 399 200 L399 230" fill="none" stroke="#5c5956" stroke-width="1.2"/>
            <image href="somehowscents-assets/logo/logo-mark.webp" x="176" y="18" width="48" height="68"/>
            <text x="200" y="196" text-anchor="middle" font-family="Jost, Arial, sans-serif" font-size="11" letter-spacing="5" fill="#e5e0d9">SCENT  /  STYLE  /  IDENTITY</text>
          </svg>
        </div>
        <div class="foot-news">
          <h4 class="serif-h">Join Our Scent Circle</h4>
          <p>Get new releases, exclusive offers, and scent stories.</p>
          <form class="newsletter" data-newsletter>
            <label class="sr-only" for="nl-email">Email</label>
            <input id="nl-email" type="email" required placeholder="Enter your email" />
            <button type="submit" aria-label="Subscribe">${ICON.arrow}</button>
          </form>
        </div>
      </div>
      <div class="wrap">
        <div class="foot-bottom">
          <div>© ${y} Allied Industrial Ventures, LLC, doing business as Somehow Scents. All rights reserved.</div>
          <nav class="legal-links" aria-label="Legal">
            <a href="terms.html">Terms of Service</a>
            <a href="privacy.html">Privacy Policy</a>
            <a href="returns.html">Refund Policy</a>
            <a href="shipping.html">Shipping Policy</a>
          </nav>
        </div>
        <nav class="foot-fine" aria-label="Help">
          ${C.supportPhone ? `<a href="tel:+1${C.supportPhone.replace(/\D/g, "")}" aria-label="Call us at ${C.supportPhone}">${C.supportPhone}</a>` : ""}<a href="contact.html">Contact</a><a href="faq.html">FAQ</a><a href="accessibility.html">Accessibility</a><a href="privacy.html#your-choices">Do Not Sell or Share My Personal Information</a>
        </nav>
      </div>
    </footer>
    <div class="drawer-scrim" data-close-cart></div>
    <aside class="drawer" aria-label="Shopping bag" aria-modal="true" role="dialog">
      <div class="drawer-head"><h3>Your Bag</h3><button class="drawer-close" data-close-cart aria-label="Close bag">×</button></div>
      <div class="drawer-body"></div>
      <div class="drawer-foot">
        <div class="totals-slot"></div>
        <button class="btn btn--block btn--gold" data-checkout style="margin-top:16px">${ICON.lock} Secure Checkout</button>
        <a class="small center" href="cart.html" style="display:block;margin-top:12px;text-decoration:underline">View full bag</a>
      </div>
    </aside>
    <div class="toast" role="status" aria-live="polite"></div>`;
  }

  /* ---------------- Scene art (hero + product tiles) ---------------- */
  // Dark editorial hero: stone plinth, lilies, two bottles. Uses C.images.hero if set.
  function lily(x, y, s, r) {
    const petal = `<path d="M0 0 C 8 -10, 26 -12, 40 -2 C 26 4, 10 6, 0 0Z"/>`;
    return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="url(#petal)">
      ${[0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a})">${petal}</g>`).join("")}
      <circle r="4" fill="#dac08c"/>${[20, 80, 140, 200, 260, 320].map((a) => `<g transform="rotate(${a})"><line x1="0" y1="0" x2="16" y2="0" stroke="#b79757" stroke-width=".7"/><circle cx="16" r="1.5" fill="#9e7e3e"/></g>`).join("")}
    </g>`;
  }
  function heroScene(ids) {
    const [a, b] = ids.map((id) => byId[id]);
    if (C.images.heroPhoto)
      return `<img class="hero-photo hero-photo--full" src="${C.images.heroPhoto}" alt="Somehow Familiar and Somehow After You eau de parfum on stone with white flowers" fetchpriority="high" />`;
    if (C.images.hero && a.image && b.image) {
      return `
      <div class="photo-scene">
        <img class="ps-bg" src="${C.images.hero}" alt="" />
        <div class="ps-rays"></div>
        <img class="ps-flower ps-flower--l" src="${(C.ingredients.find((i) => i.key === "jasmine") || {}).img || ""}" alt="" />
        <div class="ps-bottles">
          <img class="ps-b ps-b--1" src="${a.image}" alt="${esc(a.name)}" />
          <img class="ps-b ps-b--2" src="${b.image}" alt="${esc(b.name)}" />
        </div>
      </div>`;
    }
    return heroSceneSvg(a, b);
  }
  function heroSceneSvg(a, b) {
    return `
    <svg class="scene-svg" viewBox="0 0 800 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="glow" cx="62%" cy="38%" r="60%"><stop offset="0" stop-color="#806f4c" stop-opacity=".55"/><stop offset="1" stop-color="#151413" stop-opacity="0"/></radialGradient>
        <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#84785f"/><stop offset=".4" stop-color="#4b4947"/><stop offset="1" stop-color="#1d1c1b"/></linearGradient>
        <radialGradient id="petal" cx="20%" cy="50%" r="90%"><stop offset="0" stop-color="#f9f6f0"/><stop offset=".7" stop-color="#e5ded3"/><stop offset="1" stop-color="#c4b598"/></radialGradient>
      </defs>
      <rect width="800" height="520" fill="url(#glow)"/>
      <path d="M250 520 L290 430 C 320 405, 380 395, 470 392 C 560 388, 690 395, 760 420 L820 470 L820 520Z" fill="url(#rock)"/>
      ${lily(310, 300, 1.15, -20)}${lily(760, 150, 1, 10)}
      <g transform="translate(395 150)">${bottle(a, { svg: true }).replace("<svg", '<svg width="190" height="263"')}</g>
      <g transform="translate(560 112)">${bottle(b, { svg: true }).replace("<svg", '<svg width="200" height="277"')}</g>
    </svg>`;
  }

  // Product tile backdrop: florals for her, stone landscape for him.
  function tileScene(p) {
    if (p.image && p.square)
      return `<img class="tile-photo tile-photo--fill" src="${p.image}" alt="${esc(p.name)}" loading="lazy" />`;
    if (p.image)
      return `<img class="tile-blur" src="${p.image}" alt="" aria-hidden="true" loading="lazy" /><img class="tile-photo" src="${p.image}" alt="${esc(p.name)}" loading="lazy" />`;
    const [l1, l2] = p.palette;
    const back = p.gender === "women"
      ? `<rect width="200" height="170" fill="#f1ede9"/>
         <circle cx="10" cy="60" r="34" fill="${l1}" opacity=".9"/><circle cx="26" cy="140" r="30" fill="${l2}" opacity=".55"/>
         <circle cx="192" cy="40" r="30" fill="${l2}" opacity=".5"/><circle cx="185" cy="135" r="36" fill="${l1}" opacity=".85"/>
         ${[[12, 62], [24, 140], [190, 40], [186, 134]].map(([x, y]) => `<g transform="translate(${x} ${y})" fill="#ffffff" opacity=".55">${[0, 72, 144, 216, 288].map((a) => `<ellipse rx="5" ry="13" transform="rotate(${a}) translate(0 -11)"/>`).join("")}<circle r="3" fill="#d5b473"/></g>`).join("")}`
      : `<rect width="200" height="170" fill="#e4e1de"/>
         <path d="M0 110 L35 70 L60 92 L95 55 L130 88 L160 66 L200 96 L200 170 L0 170Z" fill="${l2}" opacity=".35"/>
         <path d="M0 135 L40 105 L80 125 L120 100 L170 120 L200 108 L200 170 L0 170Z" fill="${l2}" opacity=".6"/>
         <path d="M-10 170 C 20 140, 50 135, 70 150 L 80 170Z M130 170 C 150 140, 190 132, 215 150 L215 170Z" fill="#2f2e2d" opacity=".75"/>`;
    return `<svg class="tile-scene" viewBox="0 0 200 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${back}</svg>${bottle(p, { cls: "tile-bottle" })}`;
  }

  // Gift box with five bottles (offer promo). Uses C.images.giftbox if set.
  function giftBox(ids) {
    if (C.images.giftbox) return `<img class="giftbox-photo" src="${C.images.giftbox}" alt="The Somehow Five gift box with five 30ml fragrances" loading="lazy" />`;
    return `<div class="giftbox">
      <div class="gb-lid"><span class="gb-s">S</span><span class="gb-word">Somehow Scents™</span></div>
      <div class="gb-tray">${ids.map((id) => bottle(byId[id], { label: false })).join("")}</div>
    </div>`;
  }

  // Ingredient photos that match a product's notes
  function ingredientsFor(p) {
    const all = [...p.notes.top, ...p.notes.heart, ...p.notes.base].join(" ").toLowerCase();
    return (C.ingredients || []).filter((i) => all.includes(i.key));
  }

  /* ---------------- Shared renderers ---------------- */
  function productCard(p) {
    return `
    <article class="card reveal">
      <a class="card-media" href="product.html?id=${p.id}" aria-label="${esc(p.name)}">
        ${p.bestseller ? '<span class="card-badge">Bestseller</span>' : ""}
        ${tileScene(p)}
      </a>
      <div class="card-body">
        <span class="card-family">${esc(p.family)}</span>
        <a class="card-name" href="product.html?id=${p.id}">${esc(p.name)}</a>
        <span class="card-tag">${esc(p.tagline)}</span>
        ${cardRating(p.id)}
        <div class="card-foot">
          <span class="card-price">From ${money(C.sizes[0].price)}</span>
          <button class="card-add" data-quick-add="${p.id}">Add 30ml</button>
        </div>
      </div>
    </article>`;
  }

  function renderGrid(el, list) { el.innerHTML = list.map(productCard).join(""); observeReveal(); }

  /* ---------------- Star ratings (from REAL reviews in data.js only) ---------------- */
  function ratingFor(id) {
    const rs = (C.reviews || []).filter((r) => r.scent === id && Number(r.rating) > 0);
    // No written reviews yet: fall back to the store's overall rating for this scent
    const o = (C.ratings || {})[id];
    if (!rs.length && o && Number(o.avg) > 0) return { avg: Number(o.avg), count: Number(o.count) || 0, list: [] };
    return { count: rs.length, avg: rs.length ? rs.reduce((s, r) => s + Number(r.rating), 0) / rs.length : 0, list: rs };
  }
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.75 5.9 6.45.75-4.78 4.4 1.3 6.37L12 17.02l-5.72 3.2 1.3-6.37L2.8 9.45l6.45-.75z"/></svg>';
  function stars(avg, opts = {}) {
    const pct = Math.max(0, Math.min(100, (avg / 5) * 100));
    const label = avg > 0 ? `Rated ${avg.toFixed(1)} out of 5${opts.count ? ` from ${opts.count} review${opts.count === 1 ? "" : "s"}` : ""}` : "No reviews yet";
    return `<span class="stars${opts.size ? " stars--" + opts.size : ""}" role="img" aria-label="${label}">
      <span class="stars-track">${STAR.repeat(5)}<span class="stars-fill" style="width:${pct}%">${STAR.repeat(5)}</span></span>${
      avg > 0 && !opts.bare ? `<span class="stars-num">${avg.toFixed(1)}</span>${opts.count ? `<span class="stars-count">(${opts.count})</span>` : ""}` : opts.empty ? `<span class="stars-count">${opts.empty}</span>` : ""}</span>`;
  }
  function cardRating(id) { const r = ratingFor(id); return r.avg > 0 ? `<div class="card-rating">${stars(r.avg, { count: r.count, size: "sm" })}</div>` : ""; }

  /* ---------------- Welcome popup ---------------- */
  function initPopup() {
    const cfg = C.popup || {};
    const page = location.pathname.split("/").pop() || "index.html";
    if (cfg.enabled === false || ["cart.html", "checkout.html", "offer.html", "order-confirmed.html"].includes(page)) return;
    const KEY = "sh_popup_v1", days = cfg.snoozeDays ?? 7;
    try { const t = Number(localStorage.getItem(KEY) || 0); if (t && Date.now() - t < days * 864e5) return; } catch (e) { return; }
    let shown = false, lastFocus = null;
    const el = document.createElement("div");
    el.className = "popup"; el.hidden = true;
    el.innerHTML = `
      <div class="popup-scrim" data-popup-close></div>
      <div class="popup-card" role="dialog" aria-modal="true" aria-labelledby="popup-title" tabindex="-1">
        <button class="popup-x" data-popup-close aria-label="Close">${ICON.close || "×"}</button>
        <div class="popup-media">${C.images.giftbox ? `<img src="${C.images.giftbox}" alt="" />` : giftBox()}</div>
        <div class="popup-body">
          <span class="eyebrow">Welcome to Somehow</span>
          <h2 id="popup-title">Find your <em class="it">five.</em></h2>
          <p>Any five 30ml scents, gift-boxed, for ${money(C.offer.price)}. Join the Scent Circle for new releases and private offers.</p>
          <form class="popup-form" data-newsletter>
            <label class="sr-only" for="popup-email">Email</label>
            <input id="popup-email" type="email" required placeholder="Your email address" autocomplete="email" />
            <button class="btn btn--gold" type="submit">Join the Circle</button>
          </form>
          <a class="popup-link" href="offer.html">Build your set →</a>
          <button class="popup-no" data-popup-close>No thanks</button>
        </div>
      </div>`;
    document.body.append(el);
    const card = el.querySelector(".popup-card");
    const snooze = () => { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} };
    const close = () => {
      el.classList.remove("open"); document.documentElement.classList.remove("popup-lock");
      setTimeout(() => (el.hidden = true), 350); snooze(); lastFocus?.focus?.();
    };
    const open = () => {
      if (shown || document.querySelector(".drawer.open, .search.open, .mobile-nav.open")) return;
      shown = true; lastFocus = document.activeElement; el.hidden = false;
      requestAnimationFrame(() => { el.classList.add("open"); card.focus(); });
      document.documentElement.classList.add("popup-lock"); track("ViewContent", { content_name: "Welcome popup" });
    };
    el.addEventListener("click", (e) => { if (e.target.closest("[data-popup-close]")) close(); });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") { // keep focus inside the dialog
        const f = [...card.querySelectorAll("button, input, a[href]")];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    el.querySelector("form").addEventListener("submit", () => setTimeout(close, 50));
    const start = Date.now();
    setTimeout(open, cfg.delayMs ?? 9000);
    // Desktop exit intent: pointer leaves through the top of the window
    document.addEventListener("mouseout", (e) => { if (!e.relatedTarget && e.clientY < 8 && Date.now() - start > 3000) open(); });
  }

  function meter(n) { return `<span class="meter" aria-label="${n} of 5">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>`; }

  /* ---------------- Reveal on scroll ---------------- */
  let io;
  function observeReveal() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach((e) => e.classList.add("in")); return; }
    // Items that come into view together fade in one after another (a gentle stagger)
    io = io || new IntersectionObserver((ents) => {
      ents.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target, delay = Math.min(i, 5) * 90;
        if (delay) { el.style.transitionDelay = delay + "ms"; setTimeout(() => (el.style.transitionDelay = ""), delay + 1000); }
        el.classList.add("in");
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal:not(.in)").forEach((e) => io.observe(e));
  }

  /* ---------------- Smooth scrolling for in-page links ----------------
     Buttons and links that point to a section on the same page glide there
     slowly (ease in and out) instead of jumping, and stop below the sticky
     header. Visitors who ask their device for reduced motion get an instant jump. */
  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let scrollRaf = 0;
  function headerOffset() {
    const h = $(".site-header");
    return (h ? h.getBoundingClientRect().height : 0) + 20;
  }
  function glideTo(targetY, done) {
    cancelAnimationFrame(scrollRaf);
    const root = document.documentElement;
    const maxY = root.scrollHeight - window.innerHeight;
    const to = Math.max(0, Math.min(targetY, maxY)), from = window.scrollY, dist = to - from;
    if (reduceMotion() || Math.abs(dist) < 2) { window.scrollTo(0, to); done && done(); return; }
    // Slow and calm: 0.9s for short hops, up to 1.6s for long trips down the page
    const dur = Math.min(1600, Math.max(900, Math.abs(dist) * 0.55));
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    const stop = () => { cancelAnimationFrame(scrollRaf); root.style.scrollBehavior = prev; off(); };
    const off = () => ["wheel", "touchstart", "keydown"].forEach((ev) => window.removeEventListener(ev, stop));
    ["wheel", "touchstart", "keydown"].forEach((ev) => window.addEventListener(ev, stop, { passive: true }));
    let t0 = null;
    const step = (now) => {
      if (t0 === null) t0 = now;
      const p = Math.min(1, (now - t0) / dur);
      window.scrollTo(0, from + dist * easeInOut(p));
      if (p < 1) scrollRaf = requestAnimationFrame(step);
      else { stop(); done && done(); }
    };
    scrollRaf = requestAnimationFrame(step);
  }
  function scrollToEl(el, opts = {}) {
    const y = el.getBoundingClientRect().top + window.scrollY - headerOffset() - (opts.extra || 0);
    glideTo(y, () => {
      // Move keyboard focus to the section too, without a second jump
      if (opts.focus !== false) {
        if (!el.matches("a,button,input,select,textarea,summary,[tabindex]")) el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
      }
    });
  }
  function initSmoothScroll() {
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href*="#"]');
      if (!a || a.target === "_blank") return;
      const url = new URL(a.getAttribute("href"), location.href);
      if (url.pathname !== location.pathname || url.search !== location.search || url.hash.length < 2) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      closeMenuIfOpen();
      if (el.tagName === "DETAILS") el.open = true;
      if (location.hash !== url.hash) history.pushState(null, "", url.hash);
      scrollToEl(el);
    });
  }
  function closeMenuIfOpen() {
    const nav = $(".mobile-nav");
    if (nav?.classList.contains("open")) { nav.classList.remove("open"); $(".menu-toggle")?.setAttribute("aria-expanded", "false"); }
    $("#search-panel")?.classList.remove("open");
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    cart.load();
    const h = $("#sh-header");
    if (h) h.outerHTML = header(h.dataset.variant);
    const f = $("#sh-footer");
    if (f) f.outerHTML = footer();

    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-open-cart],[data-close-cart],[data-qty],[data-remove],[data-checkout],[data-quick-add],[data-search],.menu-toggle");
      if (!t) return;
      // Opening one panel closes the others, so they never stack
      if (!t.matches(".menu-toggle")) closeMenu();
      if (t.matches("[data-open-cart]")) { $("#search-panel")?.classList.remove("open"); openDrawer(); }
      else if (t.matches("[data-close-cart]")) closeDrawer();
      else if (t.matches("[data-qty]")) {
        const it = cart.items.find((i) => i.key === t.dataset.qty);
        if (it) cart.setQty(it.key, it.qty + Number(t.dataset.d));
      } else if (t.matches("[data-remove]")) cart.remove(t.dataset.remove);
      else if (t.matches("[data-checkout]")) checkout();
      else if (t.matches("[data-quick-add]")) {
        cart.addSingle(t.dataset.quickAdd, C.sizes[0].id, 1);
        toast(`${byId[t.dataset.quickAdd].name} (30ml) added to bag`);
        openDrawer();
      } else if (t.matches("[data-search]")) {
        const sp = $("#search-panel");
        sp.classList.toggle("open");
        if (sp.classList.contains("open")) $("#search-input").focus();
      } else if (t.matches(".menu-toggle")) {
        const nav = $(".mobile-nav");
        nav.classList.toggle("open");
        t.setAttribute("aria-expanded", nav.classList.contains("open"));
      }
    });
    function closeMenu() {
      const nav = $(".mobile-nav"), tg = $(".menu-toggle");
      if (nav?.classList.contains("open")) { nav.classList.remove("open"); tg?.setAttribute("aria-expanded", "false"); }
    }
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDrawer(); closeMenu(); $("#search-panel")?.classList.remove("open"); } });
    const si = $("#search-input");
    if (si) si.addEventListener("input", () => {
      const q = si.value.trim().toLowerCase();
      const res = q ? P.filter((p) => [p.name, p.family, p.mood, p.tagline, ...p.notes.top, ...p.notes.heart, ...p.notes.base].join(" ").toLowerCase().includes(q)) : [];
      $("#search-results").innerHTML = q
        ? res.length
          ? res.map((p) => `<a href="product.html?id=${p.id}">${bottle(p, { label: false })}<span>${esc(p.name)}<small>${esc(p.family)} · ${p.gender === "women" ? "For Her" : "For Him"}</small></span></a>`).join("")
          : `<p class="small">No scents match “${esc(q)}”.</p>`
        : "";
    });
    document.addEventListener("submit", (e) => {
      if (e.target.matches("[data-newsletter]")) {
        e.preventDefault();
        e.target.reset();
        track("Lead");
        toast("You’re on the list. Welcome to Somehow.");
      }
    });

    // legal page token fill-in: <span data-cfg="legalName"></span>
    $$("[data-cfg]").forEach((el) => (el.textContent = C[el.dataset.cfg] ?? ""));
    $$("[data-cfg-mail]").forEach((el) => { const v = C[el.dataset.cfgMail]; el.textContent = v; el.href = "mailto:" + v; });

    renderCartUI();
    observeReveal();
    initSmoothScroll();
    track("PageView");
    initPopup();
  }

  window.SH = { ingredientsFor, stars, ratingFor, ICON, heroScene, tileScene, giftBox, C, P, byId, $, $$, money, esc, shortName, bottle, cart, renderGrid, productCard, meter, toast, openDrawer, track, observeReveal, renderCartUI, glideTo, scrollToEl };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
