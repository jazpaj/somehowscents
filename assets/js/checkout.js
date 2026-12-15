/* =========================================================
   Checkout — collects contact + delivery details, lets the
   customer pick a shipping method, then hands the order to a
   hosted payment page (Shopify). Card details never touch
   this site.
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const { C, byId, cart, money, esc, shortName, bottle, track } = SH;
  const $ = (s) => document.querySelector(s);
  const STORE = "sh_checkout_details"; // sessionStorage: cleared when the tab closes

  if (!cart.items.length) { location.replace("cart.html"); return; }

  const STATES = [["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],["FL","Florida"],["GA","Georgia"],["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"],["PR","Puerto Rico"],["GU","Guam"],["VI","U.S. Virgin Islands"],["AS","American Samoa"],["MP","Northern Mariana Islands"],["AA","Armed Forces Americas"],["AE","Armed Forces Europe"],["AP","Armed Forces Pacific"]];
  $("#state").insertAdjacentHTML("beforeend", STATES.map(([v, n]) => `<option value="${v}">${n}</option>`).join(""));

  /* ---------- Shipping options ---------- */
  const standardCost = cart.shipping();
  const methods = [
    { id: "standard", name: "Standard Ground", eta: "3–7 business days", cost: standardCost },
    { id: "expedited", name: "Expedited Ground", eta: "2–4 business days", cost: C.expeditedShipping ?? 14.95 },
  ];
  let method = "standard";
  $("#ship-opts").innerHTML = methods.map((m, i) => `
    <label class="ship-opt">
      <input type="radio" name="shipping" value="${m.id}" ${i ? "" : "checked"} />
      <span class="ship-opt-main"><strong>${m.name}</strong><small>${m.eta}</small></span>
      <span class="ship-opt-price">${m.cost ? money(m.cost) : "Free"}</span>
    </label>`).join("");
  $("#ship-opts").addEventListener("change", (e) => { method = e.target.value; renderSummary(); saveDetails(); });

  /* ---------- Order summary ---------- */
  function lineHTML(i) {
    if (i.type === "bundle") {
      return `<div class="co-line">
        <div class="co-thumb co-thumb--set">${i.picks.slice(0, 3).map((id) => bottle(byId[id], { label: false })).join("")}<b>${i.qty}</b></div>
        <div class="co-line-info"><strong>${esc(C.offer.name)}</strong><small>5 × ${C.offer.size} · ${i.picks.map((id) => esc(shortName(byId[id]))).join(", ")}</small></div>
        <span class="co-line-price">${money(i.unit * i.qty)}</span></div>`;
    }
    const p = byId[i.id], size = C.sizes.find((s) => s.id === i.size);
    return `<div class="co-line">
      <div class="co-thumb">${bottle(p, { label: false })}<b>${i.qty}</b></div>
      <div class="co-line-info"><strong>${esc(p.name)}</strong><small>Eau de Parfum · ${size.label}</small></div>
      <span class="co-line-price">${money(i.unit * i.qty)}</span></div>`;
  }
  function totals() {
    const sub = cart.subtotal();
    const ship = methods.find((m) => m.id === method).cost;
    return { sub, ship, total: sub + ship };
  }
  function renderSummary() {
    const t = totals();
    const html = `
      <h2 class="co-summary-title">Order summary</h2>
      <div class="co-lines">${cart.items.map(lineHTML).join("")}</div>
      <div class="co-totals">
        <div><span>Subtotal</span><span>${money(t.sub)}</span></div>
        <div><span>Shipping</span><span>${t.ship ? money(t.ship) : "Free"}</span></div>
        <div><span>Taxes</span><span class="muted">Calculated before payment</span></div>
        <div class="co-grand"><span>Total</span><span><small>${C.currency}</small>${money(t.total)}</span></div>
      </div>
      <ul class="co-assure">
        <li><span aria-hidden="true">✦</span>30-day Scent Guarantee</li>
        <li><span aria-hidden="true">✦</span>Ships in 1–2 business days</li>
        <li><span aria-hidden="true">✦</span>Gift-ready packaging, no prices inside</li>
      </ul>`.replaceAll('loading="lazy"', 'loading="eager"');
    $("#co-summary").innerHTML = html;
    $("#co-summary-mobile").innerHTML = html;
    $("#co-toggle-total").textContent = money(t.total);
  }
  renderSummary();

  /* ---------- Remember details for this session ---------- */
  const form = $("#co-form");
  const fields = ["email", "firstName", "lastName", "address1", "address2", "city", "province", "zip", "phone"];
  function saveDetails() {
    const d = Object.fromEntries(fields.map((f) => [f, form.elements[f].value]));
    d.shipping = method; d.marketing = form.elements.marketing.checked;
    try { sessionStorage.setItem(STORE, JSON.stringify(d)); } catch (e) {}
  }
  try {
    const d = JSON.parse(sessionStorage.getItem(STORE) || "null");
    if (d) {
      fields.forEach((f) => { if (d[f]) form.elements[f].value = d[f]; });
      form.elements.marketing.checked = !!d.marketing;
      if (d.shipping && methods.some((m) => m.id === d.shipping)) {
        method = d.shipping;
        form.querySelector(`input[value="${method}"]`).checked = true;
        renderSummary();
      }
    }
  } catch (e) {}
  form.addEventListener("input", saveDetails);

  /* ---------- Validation ---------- */
  const MSG = {
    email: "Enter a valid email address.",
    firstName: "Enter your first name.",
    lastName: "Enter your last name.",
    address1: "Enter your street address.",
    city: "Enter your city.",
    province: "Select a state.",
    zip: "Enter a 5-digit ZIP code.",
  };
  function setError(el, msg) {
    const f = el.closest(".field");
    let m = f.querySelector(".field-error");
    if (!msg) { f.classList.remove("has-error"); el.removeAttribute("aria-invalid"); m?.remove(); return; }
    f.classList.add("has-error"); el.setAttribute("aria-invalid", "true");
    if (!m) { m = document.createElement("p"); m.className = "field-error"; m.id = el.id + "-err"; f.append(m); el.setAttribute("aria-describedby", m.id); }
    m.textContent = msg;
  }
  function check(el) {
    el.value = el.value.trimStart();
    const ok = el.checkValidity() && (!el.required || el.value.trim());
    setError(el, ok ? "" : MSG[el.name] || "Required.");
    return ok;
  }
  form.querySelectorAll("input[required], select[required]").forEach((el) => {
    el.addEventListener("blur", () => { if (el.value) check(el); });
    el.addEventListener("input", () => { if (el.closest(".has-error")) check(el); });
  });

  /* ---------- Hand-off to payment ---------- */
  const notice = $("#co-notice"), submit = $("#co-submit");
  const showNotice = (html) => { notice.innerHTML = html; notice.classList.add("show"); };

  async function shopifyCheckoutUrl(d) {
    const S = C.shopify || {};
    const gid = (v) => `gid://shopify/ProductVariant/${v}`;
    const lines = cart.items.map((i) => {
      if (i.type === "bundle") {
        return { merchandiseId: gid(S.variants.five), quantity: i.qty,
          attributes: [{ key: "Scents", value: i.picks.map((id) => byId[id].name).join(", ") }] };
      }
      return { merchandiseId: gid(S.variants[`${i.id}|${i.size}`]), quantity: i.qty };
    });
    if (lines.some((l) => l.merchandiseId.endsWith("/undefined"))) throw new Error("A product isn’t mapped to a Shopify variant yet (data.js → shopify.variants).");
    const query = `mutation($input: CartInput!) { cartCreate(input: $input) { cart { checkoutUrl } userErrors { message } } }`;
    const input = {
      lines,
      attributes: [{ key: "Requested shipping", value: methods.find((m) => m.id === method).name }],
      buyerIdentity: {
        email: d.email, ...(d.phone ? { phone: d.phone } : {}), countryCode: "US",
        deliveryAddressPreferences: [{ deliveryAddress: {
          firstName: d.firstName, lastName: d.lastName, address1: d.address1, address2: d.address2 || null,
          city: d.city, province: d.province, zip: d.zip, country: "US", phone: d.phone || null } }],
      },
    };
    const res = await fetch(`https://${S.domain}/api/2024-10/graphql.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": S.storefrontToken },
      body: JSON.stringify({ query, variables: { input } }),
    });
    const json = await res.json();
    const out = json?.data?.cartCreate;
    if (!res.ok || !out?.cart?.checkoutUrl) throw new Error(out?.userErrors?.[0]?.message || json?.errors?.[0]?.message || "Shopify didn’t return a checkout.");
    return out.cart.checkoutUrl;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    notice.classList.remove("show");
    const bad = [...form.querySelectorAll("input[required], select[required], input[pattern]")].filter((el) => !check(el));
    if (bad.length) { bad[0].focus({ preventScroll: true }); SH.scrollToEl(bad[0], { extra: 60, focus: false }); return; }

    saveDetails();
    const d = Object.fromEntries(fields.map((f) => [f, form.elements[f].value.trim()]));
    const t = totals();
    track("AddPaymentInfo", { value: t.total, currency: C.currency, num_items: cart.count() });

    const S = C.shopify || {};
    if (S.domain && S.storefrontToken) {
      submit.disabled = true; submit.textContent = "Opening secure payment…";
      try { location.href = await shopifyCheckoutUrl(d); return; }
      catch (err) {
        showNotice(`We couldn’t open the payment page. Please try again in a moment, or email <a href="mailto:${esc(C.supportEmail)}">${esc(C.supportEmail)}</a>.<br><small>${esc(err.message)}</small>`);
        submit.disabled = false; submit.textContent = "Continue to payment";
        return;
      }
    }
    if (C.checkoutUrl) { location.href = C.checkoutUrl; return; }
    if (C.testOrders) { placeTestOrder(d, t); return; }
    // Shown to shoppers until a payment provider is connected (data.js → shopify)
    console.warn("Payments not connected: add shopify.domain and shopify.storefrontToken in assets/js/data.js");
    showNotice(`Online payment is opening soon. To place this order now, email <a href="mailto:${esc(C.supportEmail)}?subject=${encodeURIComponent("Order request")}">${esc(C.supportEmail)}</a> and we’ll send you a secure payment link. Your bag is saved.`);
  });

  /* ---------- Test order (no payment provider connected) ----------
     Nothing is charged. Sends the order to api/order.php, which emails the
     customer and support@, then empties the bag and shows the confirmation page. */
  async function placeTestOrder(d, t) {
    submit.disabled = true; submit.textContent = "Placing order…";
    let n = "SS-" + String(Date.now()).slice(-6), emailed = false;
    // Send the order emails through the server (api/order.php). If the server
    // can't be reached (e.g. on GitHub Pages), the order still completes locally.
    try {
      const res = await fetch("api/order.php", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, shipping: method, marketing: form.elements.marketing.checked,
          items: cart.items.map((i) => ({ type: i.type, id: i.id, size: i.size, picks: i.picks, qty: i.qty })) }),
      });
      const r = await res.json();
      if (r.ok) { n = r.number; emailed = !!r.emailed; }
    } catch (e) {}
    const order = {
      number: n, placedAt: new Date().toISOString(), test: !emailed,
      email: d.email, ship: { firstName: d.firstName, lastName: d.lastName, address1: d.address1, address2: d.address2, city: d.city, province: d.province, zip: d.zip },
      method: methods.find((m) => m.id === method),
      items: cart.items.map((i) => ({ ...i })), sub: t.sub, shipCost: t.ship, total: t.total,
    };
    try { sessionStorage.setItem("sh_last_order", JSON.stringify(order)); sessionStorage.removeItem(STORE); } catch (e) {}
    cart.items = []; cart.save();
    setTimeout(() => location.replace("order-confirmed.html"), 600);
  }

  // Test-order mode: no payment step yet, so hide the "pay on our partner's page" box
  if (C.testOrders && !(C.shopify?.domain && C.shopify?.storefrontToken) && !C.checkoutUrl) {
    submit.textContent = "Place Order";
    $(".co-pay-box").hidden = true;
    $(".co-legal").firstChild.textContent = "By placing your order you agree to our ";
  }

  track("InitiateCheckout", { value: cart.subtotal(), currency: C.currency, num_items: cart.count() });
});
