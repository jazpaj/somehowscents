"""Regenerates the content/legal pages (about, contact, faq, shipping, returns,
terms, privacy, accessibility). Run:  python3 tools/build_pages.py
Business details (legal name, address, emails, state) are filled in at runtime
from assets/js/data.js, so normally you only edit data.js."""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

T = {
  "{LEGAL}": '<span data-cfg="legalName">[Your Company Legal Name, LLC]</span>',
  "{ADDR}": '<span data-cfg="address">[Business Address]</span>',
  "{EMAIL}": '<a data-cfg-mail="supportEmail" href="mailto:support@somehowscents.com">support@somehowscents.com</a>',
  "{PEMAIL}": '<a data-cfg-mail="privacyEmail" href="mailto:support@somehowscents.com">support@somehowscents.com</a>',
  "{STATE}": '<span data-cfg="governingState">[State]</span>',
  "{UPDATED}": '<span data-cfg="policyUpdated">December 9, 2026</span>',
}

def page(slug, title, desc, eyebrow, h1, body, intro="", head="", raw=False):
    for k, v in T.items():
        body = body.replace(k, v); intro = intro.replace(k, v)
    html = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>{title} | Somehow Scents</title>
  <meta name="description" content="{desc}" />
  <meta name="theme-color" content="#f4f3f1" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400..600&family=Jost:wght@300;400;500&display=swap" rel="stylesheet" />
  <link rel="icon" type="image/png" href="somehowscents-assets/logo/favicon-64.png" />
  <link rel="apple-touch-icon" href="somehowscents-assets/logo/apple-touch-icon.png" />
  <link rel="stylesheet" href="assets/css/styles.css" />
  {head}
  <!-- Paste Meta Pixel / TikTok Pixel / GA4 base code here -->
</head>
<body>
  <div id="sh-header"></div>
  <main>
    <header class="page-hero"><div class="wrap narrow">
      <span class="eyebrow">{eyebrow}</span>
      <h1>{h1}</h1>
      {intro}
    </div></header>
    {('<div class="wrap">' + body + '</div>') if raw else ('<article class="wrap narrow prose">' + chr(10) + body + chr(10) + '    </article>')}
  </main>
  <div id="sh-footer"></div>
  <script src="assets/js/data.js"></script>
  <script src="assets/js/app.js"></script>
</body>
</html>
'''
    with open(os.path.join(ROOT, slug + ".html"), "w") as f:
        f.write(html)

UPD = '<p class="small" style="margin-top:14px">Last updated: {UPDATED}</p>'

# ---------------------------------------------------------------- ABOUT
page("about", "Our Story", "The story behind Somehow Scents — modern luxury fragrance without the markup.",
"Our Story", "Made for the moments <em class=\"it\">you can’t explain.</em>", """
<p class="lead" style="font-size:20px">You know the feeling. Someone walks past and the air changes. You can’t name what it was — only that you’ll remember it. That’s the feeling we bottle.</p>
<h2>Why “Somehow”</h2>
<p>The best fragrances don’t announce themselves. They show up in the in-between: the hug that lasts a beat longer, the scarf that still smells like last winter, the stranger who seems strangely familiar. We named the house after that quiet, unexplainable pull.</p>
<h2>How we make them</h2>
<p>Every Somehow scent begins with a feeling, not a trend report. We develop each composition with independent perfumers, testing on real skin across seasons until it opens beautifully, settles gracefully and lingers for hours. Every bottle is an <strong>eau de parfum</strong> — a higher concentration than most everyday fragrances — so it actually lasts.</p>
<ul>
  <li><strong>Vegan & cruelty-free.</strong> No animal-derived ingredients, and we never test on animals.</li>
  <li><strong>Thoughtfully formulated.</strong> Made without parabens or phthalates, in line with IFRA standards.</li>
  <li><strong>Small batches.</strong> Blended, matured and filled in limited runs for consistency.</li>
</ul>
<h2>Why our prices make sense</h2>
<p>A large share of what you pay for traditional luxury fragrance goes to licensing, wholesale margins and counter rent. We sell directly to you, so the money goes where it belongs: into what’s inside the bottle.</p>
<h2>Start with five</h2>
<p>Choosing a signature scent online is hard. That’s why we created <a href="offer.html">The Somehow Five</a> — pick five different 30ml eaux de parfum for one price, wear them in real life, and let the right one find you.</p>
<p style="margin-top:30px"><a class="btn btn--gold" href="offer.html">Pick Your 5</a></p>
""")

# ---------------------------------------------------------------- CONTACT
page("contact", "Contact Us", "Get in touch with the Somehow Scents care team.",
"Client Care", "We’re here to <em class=\"it\">help.</em>", """
<p>Questions about a scent, an order or a return? Our team answers every message personally, usually within one business day (Monday–Friday, 9am–5pm ET).</p>
<section class="track-card" id="track" aria-labelledby="track-h">
  <h2 id="track-h">Track your order</h2>
  <p>Enter the tracking number from your shipping email and we’ll open the carrier’s tracking page.</p>
  <form class="form track-form" id="track-form" novalidate>
    <div class="track-row">
      <label>Tracking number<input name="tn" id="track-tn" required autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="e.g. 9400 1000 0000 0000 0000 00" aria-describedby="track-note"/></label>
      <label>Carrier<select name="carrier" id="track-carrier"><option value="auto">Detect automatically</option><option value="usps">USPS</option><option value="ups">UPS</option><option value="fedex">FedEx</option><option value="dhl">DHL Express</option></select></label>
      <button class="btn btn--gold" type="submit">Track</button>
    </div>
    <p class="notice" id="track-note" role="status"></p>
  </form>
  <p class="small track-help">No tracking number yet? We dispatch orders in 1–2 business days, and the carrier’s tracking may need a day before it shows movement. <a href="#contact-form">Ask us about your order</a>.</p>
</section>
<script src="assets/js/track.js?v=2" defer></script>
<div class="callout">
  <strong>Email:</strong> {EMAIL}<br/>
  <strong>Mailing address:</strong> {LEGAL}, {ADDR}<br/>
  <span class="small">Please don’t send returns to this address without a return authorization — see <a href="returns.html">Returns</a>.</span>
</div>
<h2>Send a message</h2>
<form class="form" id="contact-form">
  <div class="form-row">
    <label>Name<input name="name" required autocomplete="name"/></label>
    <label>Email<input name="email" type="email" required autocomplete="email"/></label>
  </div>
  <label>Order number (optional)<input name="order" placeholder="e.g. SH10234"/></label>
  <label>Topic
    <select name="topic"><option>Order status</option><option>Scent advice</option><option>Returns & exchanges</option><option>Damaged item</option><option>Wholesale / press</option><option>Something else</option></select>
  </label>
  <label>Message<textarea name="message" required></textarea></label>
  <div><button class="btn btn--gold" type="submit">Send Message</button></div>
  <p class="notice show" id="contact-note" role="status" hidden></p>
  <p class="small">By submitting, you agree that we may use your details to respond to you, as described in our <a href="privacy.html">Privacy Policy</a>.</p>
</form>
<script>
  document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(this);
    var to = (window.SH_CONFIG && SH_CONFIG.supportEmail) || "support@somehowscents.com";
    var subject = "[" + f.get("topic") + "] " + (f.get("order") ? "Order " + f.get("order") + " — " : "") + f.get("name");
    var body = f.get("message") + "\\n\\n— " + f.get("name") + " (" + f.get("email") + ")";
    location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    // Phones without a mail app set up do nothing on mailto, so always say what happened
    var note = document.getElementById("contact-note");
    note.innerHTML = "Your email app should now open with your message ready to send. If it doesn’t, email us at <a href=\\"mailto:" + to + "\\" style=\\"border-bottom:1px solid\\">" + to + "</a>.";
    note.hidden = false;
  });
</script>
""")

# ---------------------------------------------------------------- FAQ
# Questions live here as data, so the page, its search and its Google
# FAQ markup (JSON-LD) always stay in sync. Keep every answer true.
import json, re
FAQ = [
 ("five", "The Somehow Five", [
  ("What is The Somehow Five?",
   "Our build-your-own set: choose <strong>five different fragrances</strong> from our ten, each a full 30ml eau de parfum, for <strong>$119.99</strong> — about $24 a bottle instead of $48. Mix women’s and men’s scents however you like. <a href=\"offer.html\">Build your set</a>."),
  ("Are these full bottles or samples?",
   "Full bottles. Every bottle in the set is a 30ml eau de parfum with a fine-mist sprayer — the same fragrance as our 100ml size. Not vials, not testers."),
  ("Can I pick the same scent twice?",
   "No — each set holds five different scents, one bottle of each. If you already have a favourite and want more of it, add extra bottles individually from its product page."),
  ("Does shipping cost extra?",
   "Standard shipping is free within the U.S. on The Somehow Five and on any order of $75 or more. Expedited Ground is $14.95."),
  ("Is it a subscription?",
   "No. It’s a one-time purchase. You won’t be enrolled in anything or charged again."),
  ("Does it make a good gift?",
   "Yes. Every set arrives in our signature black gift box, and we never include prices in the package."),
  ("Can I change my picks after ordering?",
   "Email {EMAIL} within 2 hours of ordering and we’ll update your picks if the order hasn’t been processed yet. Once it ships we can’t change it — but our 30-day Scent Guarantee still applies."),
  ("Can I combine it with a discount code?",
   "The Somehow Five is already specially priced, so it can’t be combined with other promotions unless a promotion says otherwise."),
 ]),
 ("choosing", "Choosing a scent", [
  ("How do I choose a fragrance I can’t smell?",
   "Start with what you already like. Each product page lists the top, heart and base notes, an intensity rating, typical longevity and when it’s best worn. If you love fresh, clean scents, look at citrus, aquatic and aromatic families; if you prefer warm and cosy, look at vanilla, amber and woody ones. Not sure? The Somehow Five lets you try five at once, and our Scent Guarantee covers you if one isn’t right."),
  ("What’s the difference between the women’s and men’s collections?",
   "Mostly tradition. The women’s scents lean floral, fruity and gourmand; the men’s lean woody, aromatic and fresh. Fragrance has no rules — wear whichever you love."),
  ("Should I choose 30ml or 100ml?",
   "30ml (about 300 sprays) is ideal for trying a scent or rotating several. 100ml (about 1,000 sprays) is better value for a signature scent you wear every day."),
  ("What do top, heart and base notes mean?",
   "They describe how a fragrance changes on skin. Top notes are what you smell first, for 10–30 minutes. Heart notes come through after that and last a few hours. Base notes are the warm, lasting finish you’ll still notice at the end of the day."),
 ]),
 ("wear", "Wearing & caring", [
  ("What concentration are your fragrances?",
   "Every Somehow scent is an eau de parfum (EDP). EDPs contain more fragrance oil than an eau de toilette, so they last longer and project more."),
  ("How long does the scent last on skin?",
   "Most people get 6–12 hours, depending on the scent, skin type and climate. Each product page shows its estimated longevity."),
  ("How should I apply it?",
   "Spray 2–4 times on pulse points — neck, wrists, behind the ears — from about 15cm (6 inches) away. Don’t rub your wrists together; it breaks down the top notes. Applying to moisturised skin helps it last longer, and one spray on clothing adds trail."),
  ("Are your fragrances copies of designer perfumes?",
   "No. Every Somehow scent is an original composition. We’re not affiliated with, and don’t claim to replicate, any other brand."),
  ("I have sensitive skin. Is it safe for me?",
   "Fragrance contains aromatic compounds that can irritate some people. The full ingredient list is on the packaging. Patch-test on your inner arm first, and stop using it if irritation occurs. Don’t apply to broken skin, and keep away from eyes."),
  ("How should I store my fragrance?",
   "Keep it capped and away from sunlight, heat and humidity — a drawer or closet is ideal, a bathroom is not. Stored well, fragrance typically stays at its best for three years or more."),
 ]),
 ("orders", "Orders & payment", [
  ("Which payment methods do you accept?",
   "Most major credit and debit cards, along with whichever digital wallets appear at checkout. Payments are processed by PCI-compliant providers over an encrypted connection; we never see or store your full card number."),
  ("Can I cancel my order?",
   "Email {EMAIL} within 2 hours of ordering. If it hasn’t been processed yet, we’ll cancel it and refund you in full. After that, it ships as normal and you can send it back under our <a href=\"returns.html\">returns policy</a>."),
  ("I didn’t receive a confirmation email.",
   "Check your spam or promotions folder first. If it isn’t there, email {EMAIL} with the name and email used at checkout and we’ll confirm your order."),
 ]),
 ("shipping", "Shipping", [
  ("When will my order ship?",
   "We dispatch orders in <strong>1–2 business days</strong> (Monday to Friday, excluding federal holidays). As soon as your parcel is on its way, we email you a tracking link."),
  ("How long does delivery take, and what does it cost?",
   "Standard Ground takes 3–7 business days after dispatch and costs $6.95 — free on orders of $75+ and on The Somehow Five. Expedited Ground takes 2–4 business days for $14.95. See our <a href=\"shipping.html\">Shipping Policy</a> for details."),
  ("Do you ship internationally?",
   "Not yet — for now we deliver to U.S. addresses only. Perfume is classed as a flammable liquid in transport, which limits air and international shipping."),
  ("Tracking says delivered, but there’s no parcel.",
   "Ask your neighbours, check your building’s mail room, then give it 48 hours — carriers sometimes scan parcels as delivered a little early. Still missing? Email {EMAIL} no later than 14 days after the delivery date and we’ll file a claim with the carrier."),
 ]),
 ("returns", "Returns & guarantee", [
  ("What if I don’t like a scent?",
   "You’re covered by our 30-day Scent Guarantee. If you’ve opened a fragrance and it isn’t for you, contact us within 30 days of delivery for an exchange or a refund for that bottle, as long as it’s at least 70% full. It can be used once per customer, for up to two bottles per order. <a href=\"returns.html\">Read the full policy</a>."),
  ("Can I return an unopened item?",
   "Yes. Sealed, unused items can be returned for 30 days from the day they arrive, and we’ll refund what you paid for them to the card or wallet you used."),
  ("How are bottles from The Somehow Five refunded?",
   "Individual bottles from a set are refunded at the set’s per-bottle price of $24.00 ($119.99 ÷ 5). Unopened sets can be returned in full."),
  ("My order arrived damaged or incorrect.",
   "We’re sorry. Email {EMAIL} no later than 7 days after delivery. Tell us your order number and attach a picture, and we’ll replace the item free — or refund it in full, shipping included, if you’d rather."),
 ]),
]

def _slug(s): return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:60]
_plain = lambda h: re.sub(r"<[^>]+>", "", h.replace("{EMAIL}", "support@somehowscents.com"))
_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": _plain(a)}}
    for _, _, qs in FAQ for q, a in qs]}
FAQ_HEAD = '<script type="application/ld+json">' + json.dumps(_ld, ensure_ascii=False) + '</script>'

_nav = "".join(f'<a href="#{k}" data-faq-cat="{k}">{t}<span>{len(qs)}</span></a>' for k, t, qs in FAQ)
_secs = ""
for k, t, qs in FAQ:
    items = "".join(
        f'<details class="acc acc--faq" id="{_slug(q)}"><summary><span class="q">{q}</span><i aria-hidden="true"></i></summary><div class="acc-body">{a}</div></details>'
        for q, a in qs)
    _secs += f'<section class="faq-sec" id="{k}" data-faq-sec><h2>{t}</h2>{items}</section>'

FAQ_BODY = f'''
<div class="faq-layout">
  <aside class="faq-nav">
    <label class="faq-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" id="faq-q" placeholder="Search questions" aria-label="Search questions" autocomplete="off" /></label>
    <nav aria-label="FAQ topics">{_nav}</nav>
  </aside>
  <div class="faq-main">
    {_secs}
    <p class="faq-empty" id="faq-empty" hidden>No questions match that search. Try another word, or <a href="contact.html">ask us directly</a>.</p>
    <div class="faq-help">
      <div><span class="eyebrow">Still curious?</span><h3>We’re here to help.</h3><p>Write to us and a real person will reply within 1–2 business days.</p></div>
      <div class="faq-help-cta"><a class="btn btn--gold" href="contact.html">Contact us</a>{{EMAIL}}</div>
    </div>
  </div>
</div>
<script>
(() => {{
  const input = document.getElementById("faq-q"), empty = document.getElementById("faq-empty");
  const items = [...document.querySelectorAll(".acc--faq")], secs = [...document.querySelectorAll("[data-faq-sec]")];
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "");
  input.addEventListener("input", () => {{
    const words = norm(input.value).split(/\\s+/).filter(Boolean);
    let shown = 0;
    items.forEach((d) => {{
      const hit = words.every((w) => norm(d.textContent).includes(w));
      d.hidden = !hit; if (hit) shown++;
      if (words.length && hit) d.open = norm(d.querySelector(".q").textContent).includes(words.join(" "));
    }});
    secs.forEach((s) => (s.hidden = !s.querySelector(".acc--faq:not([hidden])")));
    empty.hidden = shown > 0;
  }});
  const openHash = () => {{ const el = location.hash && document.getElementById(location.hash.slice(1)); if (el && el.tagName === "DETAILS") {{ el.open = true; el.scrollIntoView({{ block: "center" }}); }} }};
  openHash(); window.addEventListener("hashchange", openHash);
  const links = [...document.querySelectorAll("[data-faq-cat]")];
  const io = new IntersectionObserver((es) => es.forEach((e) => {{ if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.dataset.faqCat === e.target.id)); }}), {{ rootMargin: "-30% 0px -60% 0px" }});
  secs.forEach((s) => io.observe(s));
}})();
</script>'''

page("faq", "FAQ", "Answers about The Somehow Five, choosing a scent, wear and care, shipping and our 30-day Scent Guarantee.",
"Help Center", "Questions, <em class=\"it\">answered.</em>", FAQ_BODY,
intro='<p class="lead">Everything you need to know about our fragrances, The Somehow Five, delivery and our 30-day Scent Guarantee.</p>',
head=FAQ_HEAD, raw=True)

# ---------------------------------------------------------------- SHIPPING
page("shipping", "Shipping Policy", "Somehow Scents shipping times, rates and delivery information.",
"Policies", "Shipping <em class=\"it\">policy.</em>", """
<h2>Processing time</h2>
<p>We pack and dispatch orders in <strong>1–2 business days</strong>. Business days are Monday to Friday, not counting U.S. federal holidays. An order placed after 12pm ET on a Friday, or at the weekend, is picked up on the following Monday (or the next business day after a holiday). Around launches, holidays and big promotions this can stretch to 4 business days — when it does, we’ll say so on the site.</p>

<h2>Rates & delivery estimates</h2>
<table>
  <tr><th>Method</th><th>Estimated delivery*</th><th>Cost</th></tr>
  <tr><td>Standard Ground</td><td>3–7 business days</td><td>$6.95 — or <strong>free</strong> on orders of $75+ and on The Somehow Five</td></tr>
  <tr><td>Expedited Ground</td><td>2–4 business days</td><td>$14.95</td></tr>
</table>
<p class="small">*Estimates start from dispatch, come from the carrier and aren’t guaranteed. Weather, carrier volume and remote addresses can add time that’s outside our control.</p>
<p>Sales tax, where it applies, is calculated at checkout and shown before you pay.</p>

<h2>Where we ship</h2>
<p>We currently ship to all 50 U.S. states, Washington D.C., and U.S. territories where ground service is available. Because perfume contains alcohol and is classified as a flammable liquid in transport, it must travel by ground. As a result:</p>
<ul>
  <li>Some APO/FPO/DPO military addresses and certain U.S. territories may have longer transit times or limited availability.</li>
  <li>We do not currently ship outside the United States.</li>
  <li>Overnight air shipping is not available.</li>
</ul>

<h2>Tracking</h2>
<p>We email you an order confirmation at checkout, then a second email with your tracking number once the parcel is on its way. The carrier’s tracking may need a day before it shows movement. You can also follow your parcel from our <a href="contact.html#track">order tracking</a> tool.</p>

<h2>Changing or cancelling an order</h2>
<p>We start packing quickly, so email {EMAIL} within <strong>2 hours</strong> of ordering if you need to cancel or change something. We’ll do it if your order hasn’t been processed yet. Once it has shipped, it can’t be changed — but you can still return it under our <a href="returns.html">Returns policy</a>.</p>

<h2>Address accuracy</h2>
<p>Please check your delivery address carefully before paying. If you spot a mistake, email {EMAIL} straight away; we can correct it up until the order ships. We can’t be responsible for parcels delivered to an incorrect address entered at checkout. If a parcel comes back to us as undeliverable, we can send it out again once the shipping cost is paid a second time.</p>

<h2>Lost, stolen or delayed packages</h2>
<p>Tracking says “delivered” but there’s no parcel? Check with neighbours and your building’s mail room, then give it 48 hours — carriers sometimes scan parcels as delivered a little early. If it still hasn’t appeared, contact us no later than <strong>14 days</strong> after the delivery date. We’ll file a claim with the carrier and work with you on a fair resolution. Risk of loss passes to you once the carrier delivers to the address you gave us.</p>

<h2>Damaged in transit</h2>
<p>Our bottles are glass, and accidents happen. If something arrives broken or leaking, email {EMAIL} no later than <strong>7 days</strong> after delivery. Include your order number plus a photo of the item and the box it came in. We’ll send a replacement free of charge, or refund you in full if you prefer.</p>
""" + UPD)

# ---------------------------------------------------------------- RETURNS
page("returns", "Returns & Refunds", "The Somehow Scents 30-day scent guarantee, returns, exchanges and refund policy.",
"Policies", "Returns & <em class=\"it\">refunds.</em>", """
<div class="callout"><strong>The short version:</strong> Unopened items can come back within 30 days of arriving for a full refund of what you paid for them, or to use our one-time Scent Guarantee on an opened fragrance you don’t love.</div>

<h2>Unopened items</h2>
<p>Unused items still in their original sealed packaging can be returned for <strong>30 days</strong> from the day they’re delivered. We refund the full price you paid for the item to the card or wallet you used. Original shipping charges aren’t refunded unless the return is because of our mistake.</p>

<h2>The 30-day Scent Guarantee (opened items)</h2>
<p>Choosing a fragrance online is personal, so we let you try it. If you’ve opened a fragrance and it isn’t right for you, contact us within 30 days of delivery and we’ll offer an exchange for a different scent or a refund for that item, provided:</p>
<ul>
  <li>The bottle is at least <strong>70% full</strong> (roughly: you’ve tested it, not finished it);</li>
  <li>The claim is made within 30 days of delivery; and</li>
  <li>The order was purchased directly from somehowscents.com.</li>
</ul>
<p>The Scent Guarantee may be used <strong>once per customer</strong> and covers up to two bottles per order. We may decline guarantee claims that show a pattern of abuse.</p>

<h2>The Somehow Five</h2>
<ul>
  <li>Unopened sets may be returned in full under the unopened-items policy above.</li>
  <li>For individual bottles from a set, refunds are calculated at the per-bottle set price of <strong>$24.00</strong> (the $119.99 set price divided by five), not the individual list price.</li>
  <li>Exchanges within a set are for another 30ml scent from the collection that isn’t already in your set, so your set still contains five different fragrances.</li>
</ul>

<h2>How to start a return</h2>
<ol>
  <li>Email {EMAIL} with your order number, the item(s), and whether you’d like a refund or exchange.</li>
  <li>We’ll reply within 1–2 business days with a return authorization and instructions. Please don’t send items back without one — unauthorized returns may not be accepted.</li>
  <li>Pack bottles securely; fragrance must ship by ground. Return shipping costs are your responsibility unless the item arrived damaged or we made an error.</li>
</ol>
<p>For some Scent Guarantee claims, we may simply ask for a photo of the bottle instead of requiring you to ship it back.</p>

<h2>Refund timing</h2>
<p>When your return arrives and has been checked (or we’ve approved a photo-based claim), we’ll email you and send the refund within <strong>5 business days</strong>, back to the card or wallet you paid with. Banks can take a further 3–10 business days to show it on your statement.</p>

<h2>Cancelling an order</h2>
<p>Need to cancel? Email {EMAIL} within 2 hours of ordering. If the order hasn’t been processed yet, we’ll cancel it and refund you in full. After that, it ships as normal and you can return it under this policy.</p>

<h2>Damaged or incorrect items</h2>
<p>If your order turns up damaged, faulty or not what you ordered, let us know no later than 7 days after delivery and attach photos. We’ll send a replacement, or refund you in full including shipping if you prefer, and we’ll cover any return postage.</p>

<h2>Items that can’t be returned</h2>
<ul>
  <li>Gift cards (if we offer them)</li>
  <li>Items marked “Final Sale” at the time of purchase</li>
  <li>Items purchased from unauthorized resellers</li>
  <li>Opened items outside the Scent Guarantee terms above</li>
</ul>

<h2>Gifts</h2>
<p>If you received an item as a gift that was shipped directly to you, we’ll issue store credit for the return value. The person who ordered it won’t be notified.</p>

<h2>Chargebacks</h2>
<p>If there’s a problem with your order, please contact us first — we can almost always fix it faster than a bank dispute. Filing a chargeback for an order we’re actively resolving may delay your resolution.</p>
""" + UPD)

# ---------------------------------------------------------------- TERMS
page("terms", "Terms of Service", "The terms that govern use of somehowscents.com and purchases from Somehow Scents.",
"Legal", "Terms of <em class=\"it\">service.</em>", """
<div class="callout"><strong>Please read carefully.</strong> Section 17 contains a binding arbitration agreement and a class-action waiver that affect how disputes are resolved. You may opt out as described in that section.</div>
<nav class="toc">
<a href="#t1">1. About these terms</a><a href="#t2">2. Eligibility</a><a href="#t3">3. Products</a><a href="#t4">4. Pricing</a><a href="#t5">5. Orders</a><a href="#t6">6. Offers & The Somehow Five</a><a href="#t7">7. Payment</a><a href="#t8">8. Shipping & title</a><a href="#t9">9. Returns</a><a href="#t10">10. Accounts</a><a href="#t11">11. Marketing messages</a><a href="#t12">12. Reviews & content</a><a href="#t13">13. Intellectual property</a><a href="#t14">14. Acceptable use</a><a href="#t15">15. Disclaimers</a><a href="#t16">16. Liability</a><a href="#t17">17. Disputes</a><a href="#t18">18. General</a>
</nav>

<h2 id="t1">1. About these terms</h2>
<p>These Terms of Service (“Terms”) are a contract between you and {LEGAL}, doing business as Somehow Scents (“Somehow,” “we,” “us”). They apply when you visit somehowscents.com (the “Site”), buy from us, or interact with us through email, text or social channels (together, the “Services”). By using the Services or placing an order, you agree to these Terms and to our <a href="privacy.html">Privacy Policy</a>. If you don’t agree, please don’t use the Services.</p>
<p>We may update these Terms from time to time. The “Last updated” date shows when they last changed. Changes apply going forward; the version in effect when you placed an order governs that order.</p>

<h2 id="t2">2. Eligibility</h2>
<p>You must be at least 18 years old, or the age of majority where you live, to purchase from us. By ordering, you confirm that you meet this requirement and that the information you provide is accurate.</p>

<h2 id="t3">3. Products</h2>
<p>We try to describe and display our fragrances accurately. Still, scent perception varies by person, skin chemistry and environment, and colors may look different on your screen. Scent notes describe the character of a composition and don’t necessarily mean a listed ingredient is present in its natural form. Packaging may change without notice.</p>
<p>Our products are cosmetics for external use only. Review the ingredient list before use, patch-test if you have sensitive skin, keep away from eyes, heat and open flame, and keep out of reach of children. Stop using a product if irritation occurs.</p>
<p>All Somehow fragrances are original compositions. Any reference to a mood, style or fragrance family is descriptive and does not imply affiliation with or endorsement by any other brand.</p>

<h2 id="t4">4. Pricing & availability</h2>
<p>Prices are in U.S. dollars and don’t include taxes or shipping unless stated. Applicable sales tax is calculated at checkout. Prices, products and promotions can change at any time. “Compare” or “value” amounts reflect the sum of our own individual list prices for the same items. If a product is listed at an incorrect price because of an error, we may cancel orders at that price — we’ll notify you and refund any amount charged.</p>

<h2 id="t5">5. Orders</h2>
<p>Your order is an offer to buy. Your confirmation email confirms we received it — not that we accepted it. We accept your order when we ship it. We may limit quantities, or refuse or cancel any order (for example, for suspected fraud, resale activity, pricing errors or stock issues). If we cancel after charging you, we’ll refund you in full.</p>
<p>Products are sold for personal use, not resale. We may cancel orders we reasonably believe are placed for commercial resale.</p>

<h2 id="t6">6. Offers & The Somehow Five</h2>
<p>From time to time we run promotions. Unless stated otherwise, promotions can’t be combined, have no cash value, aren’t transferable, and may end or change at any time.</p>
<p><strong>The Somehow Five</strong> lets you select exactly five (5) 30ml eau de parfum bottles from the fragrances shown on the offer page for the advertised set price. Each set must contain five different fragrances; the same fragrance can’t be selected more than once within a set. Selections can be changed only before your order ships. The set is a one-time purchase and does not enroll you in any subscription or recurring charge. Returns of set items are handled as described in our <a href="returns.html">Returns policy</a>, using the per-bottle set price. We may limit the number of sets per customer or household.</p>

<h2 id="t7">7. Payment</h2>
<p>We accept the payment methods shown at checkout. Payments are handled by third-party processors under their own terms; we don’t store full card numbers. You authorize us and our processors to charge your selected payment method for the order total, including taxes and shipping. You confirm you’re authorized to use that payment method.</p>

<h2 id="t8">8. Shipping, title & risk</h2>
<p>Orders are delivered to U.S. addresses only, as set out in our <a href="shipping.html">Shipping Policy</a>. Delivery dates are estimates. Title and risk of loss pass to you when the carrier delivers your order to the address you provided.</p>

<h2 id="t9">9. Returns & refunds</h2>
<p>Our <a href="returns.html">Returns & Refunds policy</a> is part of these Terms.</p>

<h2 id="t10">10. Accounts</h2>
<p>We don’t currently offer customer accounts; you can check out as a guest. If we add accounts later and you create one, keep your login details confidential and let us know right away about any unauthorized use. You’re responsible for activity under your account. We may suspend or close accounts that violate these Terms.</p>

<h2 id="t11">11. Email & text messages</h2>
<p>If you sign up for marketing emails, you can unsubscribe at any time using the link in any message. If we offer marketing texts and you opt in, you agree to receive recurring automated marketing messages at the number provided. Consent is not a condition of purchase. Message frequency varies; message and data rates may apply. Reply STOP to cancel or HELP for help. Carriers aren’t liable for delayed or undelivered messages.</p>

<h2 id="t12">12. Reviews & content you share</h2>
<p>If you submit reviews, photos, comments or other content, you confirm it’s yours, it’s truthful and reflects your honest experience, and it doesn’t violate anyone’s rights or the law. You grant us a non-exclusive, worldwide, royalty-free, perpetual license to use, reproduce, display and adapt that content (including your first name and last initial) in connection with our business and marketing. We may moderate or remove content at our discretion, but we won’t edit reviews to change their meaning or selectively suppress negative reviews.</p>

<h2 id="t13">13. Intellectual property</h2>
<p>The Site and everything on it — including the Somehow name and logo, product names, bottle designs, text, images and code — belong to us or our licensors and are protected by intellectual property laws. You may browse the Site and buy products for personal use. You may not copy, scrape, reproduce, modify, distribute or create derivative works from our content without our written permission.</p>

<h2 id="t14">14. Acceptable use</h2>
<p>You agree not to: use the Services for any unlawful purpose; interfere with or disrupt the Site’s security or operation; use bots, scrapers or automated tools to access the Site or place orders; misrepresent your identity; submit fraudulent orders, chargebacks or return claims; or post content that is false, defamatory, infringing or harmful.</p>

<h2 id="t15">15. Disclaimers</h2>
<p>To the fullest extent permitted by law, the Services are provided “as is” and “as available.” Except for any express warranties we make, we disclaim all implied warranties, including merchantability, fitness for a particular purpose and non-infringement. We don’t guarantee the Site will be uninterrupted or error-free. Nothing on the Site is medical advice.</p>

<h2 id="t16">16. Limitation of liability</h2>
<p>To the fullest extent permitted by law, Somehow and its owners, employees and suppliers won’t be liable for any special, indirect, punitive, incidental or consequential damages, or for lost profits or data, arising from your use of the Services or products. Our total liability for any claim relating to the Services or a product will not exceed the amount you paid us for the product giving rise to the claim. Some jurisdictions don’t allow certain limitations, so some of these may not apply to you.</p>
<p>You agree to indemnify and hold us harmless from claims and expenses (including reasonable attorneys’ fees) arising from your breach of these Terms or misuse of the Services.</p>

<h2 id="t17">17. Dispute resolution & arbitration</h2>
<p><strong>Talk to us first.</strong> Most concerns can be resolved quickly by emailing {EMAIL}. Before starting any formal proceeding, you and we each agree to try to resolve the dispute informally for at least 30 days after written notice.</p>
<p><strong>Arbitration.</strong> If we can’t resolve it, you and we agree that any dispute arising from these Terms, the Services or our products will be resolved by binding individual arbitration administered by the American Arbitration Association under its Consumer Arbitration Rules, rather than in court. Either party may instead bring an individual claim in small-claims court if it qualifies. The Federal Arbitration Act governs this section.</p>
<p><strong>Class-action waiver.</strong> Claims may be brought only on an individual basis — not as a plaintiff or class member in any class, collective or representative action. The arbitrator may not consolidate claims or preside over a class proceeding.</p>
<p><strong>Opt-out.</strong> You can opt out of this arbitration agreement by emailing {EMAIL} with the subject “Arbitration Opt-Out,” your name and the email used for your order, within 30 days of first accepting these Terms.</p>

<h2 id="t18">18. General</h2>
<p>These Terms are governed by the laws of the State of {STATE}, without regard to conflict-of-law rules, except where the arbitration section above or applicable consumer law says otherwise. Subject to Section 17, courts located in {STATE} have exclusive jurisdiction. If any part of these Terms is unenforceable, the rest remains in effect. Our failure to enforce a provision isn’t a waiver. You may not assign these Terms; we may assign them in connection with a business transfer. These Terms, together with the policies they reference, are the entire agreement between us regarding the Services. We aren’t responsible for delays caused by events beyond our reasonable control.</p>

<h2>Contact</h2>
<p>{LEGAL}<br/>{ADDR}<br/>{EMAIL}</p>
""", UPD)

# ---------------------------------------------------------------- PRIVACY
page("privacy", "Privacy Policy", "How Somehow Scents collects, uses and protects your personal information.",
"Legal", "Privacy <em class=\"it\">policy.</em>", """
<p>This policy covers the personal information {LEGAL} (“Somehow,” “we,” “us”) collects when you browse somehowscents.com, buy from us or get messages from us. It explains what we do with that information and how you stay in control of it. We never sell your personal information for money. If we use advertising cookies or pixels, some state laws count that as “sharing” or “targeted advertising” — you can opt out as explained below.</p>
<nav class="toc">
<a href="#p1">Information we collect</a><a href="#p2">How we use it</a><a href="#p3">Cookies, storage & pixels</a><a href="#p4">How we share it</a><a href="#your-choices">Your choices</a><a href="#p6">State privacy rights</a><a href="#p7">Retention & security</a><a href="#p8">Children</a><a href="#p10">Other sites</a><a href="#p9">Changes & contact</a>
</nav>

<h2 id="p1">Information we collect</h2>
<h3>Information you give us</h3>
<ul>
  <li><strong>Order details:</strong> your name, email, delivery address, phone number (optional, for delivery updates) and what you bought. Card details are entered on our payment provider’s secure page and go straight to them; we only receive limited details such as card type and the last four digits.</li>
  <li><strong>Sign-ups:</strong> your email address if you join our list, and whether you ticked the box to hear about new scents and offers at checkout.</li>
  <li><strong>Communications:</strong> messages you send us through the contact form or by email, reviews and survey answers.</li>
</ul>
<h3>Information collected automatically</h3>
<ul>
  <li><strong>Device & usage data:</strong> IP address, browser and device type, approximate location derived from IP, pages viewed, links clicked, referring URLs and time on site.</li>
  <li><strong>Cookies, pixels & similar technologies:</strong> see below.</li>
</ul>
<h3>Information from others</h3>
<ul>
  <li>Advertising and analytics partners (for example, which ad brought you to the Site), payment and fraud-prevention providers, and shipping carriers (delivery status).</li>
</ul>

<h2 id="p2">How we use it</h2>
<ul>
  <li>To process, ship and support your orders, returns and guarantee claims;</li>
  <li>To communicate with you about orders and respond to your questions;</li>
  <li>To send marketing emails or texts if you’ve opted in, and to show you relevant ads;</li>
  <li>To understand how the Site is used and improve our products and experience;</li>
  <li>To detect and prevent fraud, abuse and security issues;</li>
  <li>To comply with legal obligations and enforce our <a href="terms.html">Terms</a>.</li>
</ul>

<h2 id="p3">Cookies, browser storage & pixels</h2>
<h3>What the Site stores in your browser</h3>
<p>To make the shop work, the Site saves a few small items in your own browser. They stay on your device and aren’t used for advertising:</p>
<table>
  <tr><th>What</th><th>Why</th><th>How long</th></tr>
  <tr><td>Your bag</td><td>Keeps the items you’ve added when you move between pages or come back later</td><td>Until you empty your bag or clear your browser data</td></tr>
  <tr><td>Sign-up pop-up</td><td>Remembers that you closed it, so it doesn’t keep reappearing</td><td>7 days</td></tr>
  <tr><td>Checkout details</td><td>Keeps what you typed at checkout if you go back to your bag</td><td>Until you close the tab</td></tr>
  <tr><td>Last order</td><td>Shows your order confirmation page</td><td>Until you close the tab</td></tr>
</table>
<h3>Advertising & analytics tools</h3>
<p>We may use cookies, pixels and similar tools from partners such as Meta (Facebook/Instagram), TikTok, Google and our e-commerce and email platforms to understand how the Site is used and to measure and personalize our ads. When these tools are active, those partners may collect information about your activity on our Site and on other sites over time. If your browser sends a Global Privacy Control signal, the Site doesn’t send advertising events about your visit to these partners.</p>
<p>You can block or delete cookies and stored data in your browser settings; doing so may empty your bag. Learn more about interest-based advertising at <a href="https://optout.aboutads.info" rel="noopener" target="_blank">optout.aboutads.info</a> and <a href="https://www.networkadvertising.org/choices/" rel="noopener" target="_blank">networkadvertising.org/choices</a>.</p>

<h2 id="p4">How we share it</h2>
<ul>
  <li><strong>Service providers</strong> who help us run the business — hosting, e-commerce platform, payment processing, fulfillment and shipping, customer support, email/SMS, analytics — under contracts that limit their use of the data.</li>
  <li><strong>Advertising partners</strong>, through cookies and pixels as described above.</li>
  <li><strong>Legal & safety:</strong> when required by law or to protect rights, property or safety, including fraud prevention.</li>
  <li><strong>Business transfers:</strong> as part of a merger, acquisition or sale of assets.</li>
  <li><strong>With your consent</strong> or at your direction.</li>
</ul>
<p>Mobile phone numbers and SMS opt-in consent are never shared with third parties for their own marketing purposes.</p>
<p><strong>Order tracking:</strong> if you use the tracking tool on our Contact page, your tracking number is sent to the carrier you choose (USPS, UPS, FedEx or DHL) so their site can show your parcel’s status. Their own privacy policies apply there.</p>

<h2 id="your-choices">Your choices</h2>
<ul>
  <li><strong>Marketing email:</strong> click “unsubscribe” in any email.</li>
  <li><strong>Text messages:</strong> reply STOP to any message.</li>
  <li><strong>Opt out of targeted advertising / “sharing”:</strong> email {PEMAIL} with the subject “Do Not Sell or Share.” We also honor the <strong>Global Privacy Control (GPC)</strong> signal sent by supported browsers and extensions as an opt-out for that browser.</li>
  <li><strong>Cookies & stored data:</strong> block or delete them in your browser settings.</li>
</ul>

<h2 id="p6">State privacy rights</h2>
<p>Residents of California, Colorado, Connecticut, Virginia, Utah, Texas, Oregon and other states with consumer privacy laws may have the right to:</p>
<ul>
  <li>Know or access the personal information we hold about you;</li>
  <li>Correct inaccurate information;</li>
  <li>Delete your personal information;</li>
  <li>Receive a portable copy of your information;</li>
  <li>Opt out of the sale or sharing of personal information and of targeted advertising;</li>
  <li>Not be discriminated against for exercising these rights.</li>
</ul>
<p>To make a request, email {PEMAIL}. We’ll need to verify your identity, typically by matching information you provide with what we have on file. You may use an authorized agent with signed permission. If we decline your request, you may appeal by replying to our decision; if we deny the appeal, you can contact your state attorney general.</p>
<p><strong>California notice:</strong> In the last 12 months we collected the categories described in “Information we collect” (identifiers, commercial information, internet activity, approximate geolocation, and inferences about product preferences) for the purposes described above. We have not sold personal information. When advertising pixels are active on the Site, identifiers and internet activity may be “shared” with advertising partners for cross-context behavioral advertising, and you can opt out as described above. We don’t knowingly sell or share the personal information of consumers under 16. We don’t use sensitive personal information to infer characteristics about you.</p>

<h2 id="p7">Retention & security</h2>
<p>We keep personal information for as long as needed for the purposes above — for example, order records are typically kept for as long as required for tax and accounting purposes — and then delete or de-identify it. We use reasonable administrative, technical and physical safeguards, but no system is completely secure.</p>

<h2 id="p8">Children</h2>
<p>Somehow Scents is meant for adults, and we don’t direct the Site to children under 13 or knowingly collect their personal information. If you think a child has given us their details, email {PEMAIL} and we’ll delete them.</p>

<h2 id="p10">Other sites & where we operate</h2>
<p>Links to other websites — including carriers, payment providers and social networks — are governed by those sites’ own privacy policies. We operate in the United States, and the information we collect is stored and processed there.</p>

<h2 id="p9">Changes & contact</h2>
<p>When we update this policy, we’ll change the “Last updated” date. For significant changes, we’ll give extra notice where the law requires it.</p>
<p>Questions or requests: {PEMAIL}<br/>{LEGAL}, {ADDR}</p>
""", UPD)

# ---------------------------------------------------------------- ACCESSIBILITY
page("accessibility", "Accessibility", "Somehow Scents accessibility statement.",
"Legal", "Accessibility <em class=\"it\">statement.</em>", """
<p>We want everyone to be able to discover and shop Somehow. We’re working to make somehowscents.com conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA, including keyboard navigation, text alternatives for images, sufficient color contrast and support for screen readers and reduced-motion preferences.</p>
<p>Accessibility is ongoing work, and some parts of the Site — including content from third-party providers — may not yet fully meet these standards. We review the Site regularly and fix issues as we find them.</p>
<h2>Need help or found a barrier?</h2>
<p>If you have trouble using any part of the Site, email {EMAIL} with the page and a description of the issue. We’ll respond within two business days and can help you place an order directly.</p>
""", UPD)

print("Pages built.")
