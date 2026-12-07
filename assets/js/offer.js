/* =========================================================
   The Somehow Five — "Create Your Bundle" picker
   Customers choose exactly 5 DISTINCT scents (checkbox model).
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const { ICON, heroScene, tileScene, bottle, C, P, byId, money, esc, shortName, meter, cart, toast, openDrawer, track } = SH;
  const MAX = C.offer.picks;
  const WAS = C.sizes[0].price * MAX;
  const picks = []; // ordered list of distinct product ids

  const $ = (s) => document.querySelector(s);
  const addBtn = $("#add-set");
  const svg = (d, extra = "") =>
    `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
  const GIFT = svg('<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8c-1.5-3-5-4.5-6-2.5S8.5 8 12 8zM12 8c1.5-3 5-4.5 6-2.5S15.5 8 12 8z"/>');
  const HEADSET = svg('<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19v.5a2.5 2.5 0 01-2.5 2.5H13"/>');
  const CART = ICON.bag;

  /* ---------- Static parts ---------- */
  $("#hero-scene").innerHTML = heroScene(["somehow-familiar", "somehow-after-you"]);
  $("#hero-feats").innerHTML = [
    [ICON.diamond, "Premium<br>Quality"],
    [ICON.flask, "Long-Lasting<br>Scents"],
    [GIFT, "Gift-Ready<br>Box"],
  ].map(([ic, t]) => `<div class="feat">${ic}<span>${t}</span></div>`).join("");

  $("#trust-row").innerHTML = [
    [ICON.truck, "Fast &amp; Reliable Shipping", "Ships within 1–2 business days."],
    [ICON.refresh, "Easy Returns", "Hassle-free returns within 30 days."],
    [ICON.lock, "Secure Checkout", "Your payment is protected and encrypted."],
    [HEADSET, "Customer Support", "We’re here to help, every day."],
  ].map(([ic, b, s]) => `<div>${ic}<span><b>${b}</b><small>${s}</small></span></div>`).join("");

  $("#bb-was").textContent = money(WAS);
  $("#bb-now").textContent = money(C.offer.price);
  $("#bb-save").textContent = `SAVE ${Math.round((1 - C.offer.price / WAS) * 100)}%`;

  /* ---------- Cards ---------- */
  function card(p) {
    return `
    <article class="pick" data-id="${p.id}" role="checkbox" aria-checked="false" tabindex="0" aria-label="${esc(p.name)} — ${esc(p.keys)}">
      <span class="check" aria-hidden="true">${CHECK}</span>
      ${p.bestseller ? '<span class="card-badge">Bestseller</span>' : ""}
      <div class="pick-media">${tileScene(p)}</div>
      <div class="pick-info">
        <div class="pick-name"><small>Somehow</small>${esc(shortName(p).toUpperCase())}</div>
        <div class="pick-keys">${esc(p.keys)}</div>
        <button type="button" class="pick-more" data-qv="${p.id}" aria-label="Notes and details for ${esc(p.name)}">Notes &amp; details</button>
      </div>
    </article>`;
  }
  document.querySelectorAll(".pick-row").forEach((row) => {
    row.innerHTML = P.filter((p) => p.gender === row.dataset.gender).map(card).join("");
  });

  /* ---------- State ---------- */
  function sync() {
    const n = picks.length;
    const left = MAX - n;
    document.querySelectorAll(".pick").forEach((el) => {
      const on = picks.includes(el.dataset.id);
      el.classList.toggle("selected", on);
      el.setAttribute("aria-checked", on);
    });

    const vis = $("#bb-visual");
    vis.classList.toggle("empty", n === 0);
    vis.innerHTML = n === 0
      ? P.slice(0, MAX).map((p) => bottle(p, { label: false })).join("")
      : [...picks.map((id) => bottle(byId[id], { label: false })),
         ...P.filter((p) => !picks.includes(p.id)).slice(0, left).map((p) => bottle(p, { label: false, cls: "ghost" }))].join("");

    $("#bb-dots").innerHTML = Array.from({ length: MAX }, (_, i) => `<span class="dot${i < n ? " on" : ""}">${CHECK}</span>`).join("");
    $("#bb-count").textContent = `${n} of ${MAX} selected`;

    addBtn.disabled = n !== MAX;
    addBtn.innerHTML = n === MAX ? `${CART} Add to Cart` : `Select ${left} More`;
  }

  function toggle(id) {
    const i = picks.indexOf(id);
    if (i > -1) picks.splice(i, 1);
    else if (picks.length >= MAX) { toast("Your bundle is full — unselect one to swap."); return; }
    else picks.push(id);
    sync();
    if (i === -1 && picks.length === MAX) toast("Bundle complete — add it to your cart.");
  }

  /* ---------- Events ---------- */
  const picker = $("#picker");
  picker.addEventListener("click", (e) => {
    const more = e.target.closest("[data-qv]");
    if (more) { e.stopPropagation(); openQV(more.dataset.qv); return; }
    const c = e.target.closest(".pick");
    if (c) toggle(c.dataset.id);
  });
  picker.addEventListener("keydown", (e) => {
    if (!e.target.matches(".pick")) return; // let the inner button handle its own keys
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(e.target.dataset.id); }
  });

  addBtn.addEventListener("click", () => {
    if (picks.length !== MAX) return;
    cart.addBundle([...picks]);
    picks.length = 0;
    sync();
    openDrawer();
    toast(`${C.offer.name} added to your cart`);
  });

  /* ---------- Quick view ---------- */
  const qv = $("#qv");
  let lastFocus = null;
  function qvButton(id) {
    const on = picks.includes(id);
    return `<button class="btn btn--block" style="margin-top:22px" data-qv-toggle="${id}">${on ? "Remove from my bundle" : "Add to my bundle"}</button>`;
  }
  function openQV(id) {
    const p = byId[id];
    lastFocus = document.activeElement;
    $("#qv-media").innerHTML = tileScene(p);
    $("#qv-body").innerHTML = `
      <span class="eyebrow">${esc(p.family)} · ${p.gender === "women" ? "For Her" : "For Him"}</span>
      <h3>${esc(p.name)}</h3>
      <p style="font-family:var(--serif);font-style:italic;font-size:19px;color:var(--ink-2)">${esc(p.tagline)}</p>
      <p style="font-size:15px">${esc(p.description)}</p>
      <div class="specs" style="margin-top:16px">
        <div><span>Top</span><span>${p.notes.top.map(esc).join(", ")}</span></div>
        <div><span>Heart</span><span>${p.notes.heart.map(esc).join(", ")}</span></div>
        <div><span>Base</span><span>${p.notes.base.map(esc).join(", ")}</span></div>
        <div><span>Intensity</span>${meter(p.intensity)}</div>
        <div><span>Longevity</span><span>${esc(p.longevity)}</span></div>
      </div>
      ${qvButton(id)}`;
    qv.classList.add("open");
    qv.querySelector(".modal-close").focus();
    track("ViewContent", { content_ids: [p.id], content_type: "product" });
  }
  function closeQV() {
    if (!qv.classList.contains("open")) return;
    qv.classList.remove("open");
    if (lastFocus) lastFocus.focus();
  }
  qv.addEventListener("click", (e) => {
    if (e.target === qv || e.target.closest("[data-qv-close]")) { closeQV(); return; }
    const a = e.target.closest("[data-qv-toggle]");
    if (a) { toggle(a.dataset.qvToggle); closeQV(); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeQV(); });

  /* ---------- Proof row (REAL reviews only, from data.js) ---------- */
  if (C.reviews.length) {
    const r0 = C.reviews[0];
    const avg = C.reviews.reduce((s, r) => s + Number(r.rating || 0), 0) / C.reviews.length;
    const stars = "★".repeat(Math.round(avg)) + "☆".repeat(5 - Math.round(avg));
    $("#proof-slot").innerHTML = `
      <div class="proof">
        <div>
          <div class="stars" aria-label="${avg.toFixed(1)} out of 5 stars">${stars}</div>
          <h3>Loved by our customers</h3>
          <p class="small" style="margin:0">From verified buyers of Somehow Scents.</p>
        </div>
        <div class="proof-quote">
          <div><p>“${esc(r0.text)}”</p><div class="who">— ${esc(r0.name)}${r0.scent && byId[r0.scent] ? " · " + esc(byId[r0.scent].name) : ""}</div></div>
        </div>
        <div class="proof-stats">
          <div class="laurel"><b>${avg.toFixed(1)}/5</b><span>Average rating<br>(${C.reviews.length} review${C.reviews.length === 1 ? "" : "s"})</span></div>
        </div>
      </div>`;
  }

  /* ---------- Init ---------- */
  const pre = new URLSearchParams(location.search).get("add");
  if (pre && byId[pre]) picks.push(pre);
  sync();
  track("ViewContent", { content_ids: ["somehow-five"], content_type: "product_group", value: C.offer.price, currency: C.currency });
});
