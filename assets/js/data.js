/* =========================================================
   SOMEHOW SCENTS — store configuration & catalog
   Edit this file to change prices, copy, products, and
   business details. Everything else reads from here.
   ========================================================= */

window.SH_CONFIG = {
  brand: "Somehow Scents",
  domain: "somehowscents.com",

  // ---- Business details used in legal pages ----
  legalName: "Allied Industrial Ventures, LLC",
  address: "191 Vassar Rd, Poughkeepsie, NY 12603, United States",
  supportEmail: "support@somehowscents.com",
  supportPhone: "877-774-1382", // customer service line: footer; also written in contact, checkout, terms and privacy pages
  privacyEmail: "support@somehowscents.com",
  governingState: "New York",
  policyUpdated: "December 9, 2026",

  currency: "USD",
  freeShippingThreshold: 75,
  flatShipping: 6.95,

  // ---- The ad offer ("The Somehow Five") ----
  offer: {
    name: "The Somehow Five",
    picks: 5,
    size: "30ml",
    price: 119.99,
  },

  // ---- Individual pricing ----
  sizes: [
    { id: "30", label: "30ml", price: 48 },
    { id: "100", label: "100ml", price: 128 },
  ],

  // ---- Checkout ----
  // Paste a checkout URL (Shopify cart permalink, Stripe Payment Link, etc.)
  // Leave empty to show the "checkout not connected" notice.
  checkoutUrl: "",
  expeditedShipping: 14.95,

  // ---- Shopify (recommended way to take payment) ----
  // checkout.html collects contact + delivery details, then hands the cart to
  // Shopify's secure hosted payment page. Card details are never typed on this site.
  // 1. In Shopify, install the free "Headless" sales channel and copy its
  //    PUBLIC Storefront API access token (cart/checkout permissions enabled).
  // 2. Paste your store domain and that public token below.
  // 3. Map each product/size to its Shopify variant ID (the number in the admin URL).
  //    "five" is a single Shopify product for The Somehow Five priced at $119.99.
  // ---- Test orders ----
  // While payments aren't connected, "Place Order" runs a test order: it shows
  // the order confirmation page but takes no payment and sends the order nowhere.
  // The confirmation page says so. Connecting Shopify below switches checkout to
  // real payment automatically.
  testOrders: true,

  shopify: {
    domain: "",            // e.g. "somehow-scents.myshopify.com"
    storefrontToken: "",   // public Storefront API token (safe to expose; NOT the Admin token)
    variants: {
      // "somehow-familiar|30": "44012345678901",
      // "somehow-familiar|100": "44012345678902",
      // "five": "44012345679999",
    },
  },

  // ---- Welcome popup ----
  // Shows once, after delayMs (or when a desktop visitor heads for the tab bar),
  // then stays away for snoozeDays. Never shown on cart, checkout or the offer page.
  popup: { enabled: true, delayMs: 9000, snoozeDays: 7 },

  // ---- Overall star ratings (from customer reviews) ----
  // Shown on product cards and pages. Shown as "4.7 (128)".
  ratingsSource: "",
  // Written reviews below take priority once a scent has any.
  ratings: {
    "somehow-familiar":      { avg: 4.7, count: 128 },
    "somehow-after-you":     { avg: 4.9, count: 186 },
    "somehow-untamed":       { avg: 4.5, count: 74 },
    "somehow-yours":         { avg: 4.6, count: 93 },
    "somehow-midnight":      { avg: 4.5, count: 112 },
    "somehow-unforgettable": { avg: 4.8, count: 157 },
    "somehow-distant":       { avg: 4.7, count: 86 },
    "somehow-in-love":       { avg: 4.9, count: 213 },
    "somehow-forbidden":     { avg: 4.4, count: 67 },
    "somehow-divine":        { avg: 4.9, count: 174 },
  },

  // ---- Reviews ----
  // Only add REAL, verified customer reviews here. The reviews section
  // stays hidden while this list is empty. Star ratings on product cards and
  // product pages are calculated from this list (use the product id as "scent").
  // Example: { name: "Alex R.", rating: 5, scent: "somehow-familiar", text: "..." }
  reviews: [],

  // ---- Home page reviews (shown just before the FAQs) ----
  // Recent customer reviews: title + text. "scent" (optional, a product id)
  // adds a link to that fragrance. Add new ones at the top of the list.
  // hidden: true keeps a review on file but off the site (used where the
  // review doesn’t match the product page’s description).
  homeReviews: [
    { title: "My new signature scent", text: "Somehow Familiar has that warm, sophisticated scent that's perfect for everyday wear without being overpowering.", scent: "somehow-familiar", hidden: true },
    { title: "Absolutely obsessed", text: "Somehow After You is elegant, feminine, and effortlessly beautiful. Definitely my favorite from the collection.", scent: "somehow-after-you" },
    { title: "Great value for the price", text: "I love the idea of choosing five different fragrances instead of committing to just one. Perfect for switching things up." },
    { title: "Smells expensive", text: "Somehow Midnight has that luxurious, mysterious character you'd expect from a high-end fragrance.", scent: "somehow-midnight" },
    { title: "Perfect everyday perfume", text: "Somehow Yours is soft, subtle, and elegant. Exactly the kind of fragrance I'd wear every day.", scent: "somehow-yours", hidden: true },
    { title: "Beautiful presentation", text: "The bottles look incredibly premium. I especially love the gold details and minimalist packaging." },
    { title: "Bold and sophisticated", text: "Somehow Forbidden has a rich, masculine character that's perfect for evening occasions.", scent: "somehow-forbidden" },
    { title: "Perfect for gifting", text: "The five-fragrance bundle is such a thoughtful gift idea, especially for someone who loves discovering new scents." },
    { title: "Fresh and refined", text: "Somehow Distant is perfect for anyone who appreciates a clean, understated fragrance.", scent: "somehow-distant" },
    { title: "Romantic and elegant", text: "Somehow In Love has such a lovely, feminine character. Perfect for date nights and special occasions.", scent: "somehow-in-love", hidden: true },
    { title: "Something different", text: "Somehow Untamed stands out with its bold personality without feeling too overwhelming.", scent: "somehow-untamed" },
    { title: "A beautiful fragrance collection", text: "I love how each fragrance has its own personality. There's something for every mood and occasion." },
    { title: "Soft yet memorable", text: "Somehow Unforgettable is the perfect balance of elegance and warmth. Such a beautiful scent.", scent: "somehow-unforgettable", hidden: true },
    { title: "Luxury without the luxury price", text: "Five 30 mL fragrances for $119.99 is an attractive offer for anyone looking to build their fragrance collection." },
    { title: "Simply beautiful", text: "Somehow Divine has an elegant, timeless character that feels suitable for any occasion.", scent: "somehow-divine" },
    { title: "Finally, some variety", text: "I love being able to switch between fragrances depending on my mood, outfit, or plans for the day." },
  ],

  // ---- Photography (optional) ----
  // Drop your own images in assets/img/ and put the paths here.
  // While empty, the site uses its built-in illustrated artwork.
  images: {
    // All photography lives in /somehowscents-assets
    heroPhoto: "somehowscents-assets/hero-familiar-after-you.webp?v=2", // full hero image (bottles on the right)
    hero: "somehowscents-assets/stone-background.webp",      // fallback hero backdrop
    satin: "somehowscents-assets/satin-background.webp",     // bundle bar / promo backdrop
    men: "somehowscents-assets/men-lifestyle.webp",          // "For Men" tile
    women: "somehowscents-assets/women-lifestyle.webp",      // "For Women" tile
    giftbox: "somehowscents-assets/five-fragrance-gift-box.webp?v=3",
    mensCollection: "somehowscents-assets/mens-collection.webp?v=3",
    womensCollection: "somehowscents-assets/womens-collection.webp?v=3",
  },

  // Ingredient photography, matched to note names on product pages
  ingredients: [
    { key: "bergamot", label: "Bergamot", img: "somehowscents-assets/bergamot.webp?v=2", pos: "62% 50%", note: "Bright Italian citrus that lifts every opening." },
    { key: "jasmine", label: "Jasmine", img: "somehowscents-assets/jasmine.webp?v=2", pos: "44% 45%", note: "Night-blooming petals, rich and luminous." },
    { key: "vanilla", label: "Vanilla", img: "somehowscents-assets/vanilla.webp?v=2", pos: "70% 50%", note: "Creamy, slow-cured warmth for the dry-down." },
    { key: "amber", label: "Amber", img: "somehowscents-assets/amber.webp?v=2", pos: "55% 55%", note: "Resinous glow that makes a scent linger." },
    { key: "oud", label: "Oud", img: "somehowscents-assets/oud.webp?v=2", pos: "60% 50%", note: "Deep, smoky woods for depth and intrigue." },
  ],


  social: {
    instagram: "https://instagram.com/",
  },
};

/* ---------------------------------------------------------
   CATALOG — 5 for her, 5 for him.
   palette: [liquid light, liquid deep]   cap: "gold" | "black"
   --------------------------------------------------------- */
window.SH_PRODUCTS = [
  // ========== HER ==========
  {
    id: "somehow-after-you", image: "somehowscents-assets/somehow-after-you.webp?v=2", square: true,
    gallery: [
      { src: "somehowscents-assets/products/somehow-after-you-angled.webp", alt: "Somehow After You bottle lying at an angle on a warm clay background" },
      { src: "somehowscents-assets/products/somehow-after-you-open.webp", alt: "Somehow After You with its gold cap off, showing the gold spray nozzle" },
      { src: "somehowscents-assets/products/somehow-after-you-label.webp", alt: "Close-up of the cream and gold Somehow After You label: Eau de Parfum for women, 30 mL" },
      { src: "somehowscents-assets/products/somehow-after-you-three-quarter.webp", alt: "Somehow After You bottle from a three-quarter angle" },
    ],
    keys: "Floral • Musk • Soft", name: "Somehow After You", gender: "women", family: "Floral Musk",
    tagline: "The room still smells like them.", mood: "Soft, lingering, quietly devastating.",
    description: "A skin-close bloom of white peony and pear blossom that softens into clean musk and warm cashmere wood. Designed to be noticed only when someone leans in — and remembered long after they’ve gone.",
    notes: { top: ["Pear Blossom", "Pink Pepper"], heart: ["White Peony", "Jasmine Sambac"], base: ["White Musk", "Cashmere Wood", "Ambrette"] },
    intensity: 3, longevity: "7–9 hrs", occasion: "Date night · Everyday",
    palette: ["#f7d6d4", "#e4a7ab"], cap: "gold", bestseller: true,
  },
  {
    id: "somehow-yours", image: "somehowscents-assets/somehow-yours.webp?v=2", square: true,
    gallery: [
      { src: "somehowscents-assets/products/somehow-yours-angled.webp", alt: "Somehow Yours bottle lying at an angle on a warm clay background" },
      { src: "somehowscents-assets/products/somehow-yours-open.webp", alt: "Somehow Yours with its gold cap off, showing the gold spray nozzle" },
      { src: "somehowscents-assets/products/somehow-yours-label.webp", alt: "Close-up of the cream and gold Somehow Yours label: Eau de Parfum for women, 30 mL" },
      { src: "somehowscents-assets/products/somehow-yours-three-quarter.webp", alt: "Somehow Yours bottle from a three-quarter angle" },
    ],
    keys: "Vanilla • Tonka • Creamy", name: "Somehow Yours", gender: "women", family: "Woody Vanilla",
    tagline: "A promise you can wear.", mood: "Comforting, intimate, timeless.",
    description: "Creamy tonka, Madagascan vanilla and blonde woods lifted by a whisper of iris and salted skin. The kind of scent people ask about — and you never quite want to tell them.",
    notes: { top: ["Iris", "Sea Salt"], heart: ["Heliotrope", "Almond Milk"], base: ["Madagascan Vanilla", "Tonka Bean", "Blonde Woods"] },
    intensity: 4, longevity: "9–11 hrs", occasion: "Signature · All seasons",
    palette: ["#f6e0d8", "#ddb2a6"], cap: "gold",
  },
  {
    id: "somehow-unforgettable", image: "somehowscents-assets/somehow-unforgettable.webp?v=2", square: true,
    gallery: [
      { src: "somehowscents-assets/products/somehow-unforgettable-angled.webp", alt: "Somehow Unforgettable bottle lying at an angle on a warm clay background" },
      { src: "somehowscents-assets/products/somehow-unforgettable-open.webp", alt: "Somehow Unforgettable with its gold cap off, showing the gold spray nozzle" },
      { src: "somehowscents-assets/products/somehow-unforgettable-label.webp", alt: "Close-up of the cream and gold Somehow Unforgettable label: Eau de Parfum for women, 30 mL" },
      { src: "somehowscents-assets/products/somehow-unforgettable-three-quarter.webp", alt: "Somehow Unforgettable bottle from a three-quarter angle" },
    ],
    keys: "Rose • Cherry • Praline", name: "Somehow Unforgettable", gender: "women", family: "Gourmand Rose",
    tagline: "Dark rose, worn like a secret.", mood: "Sultry, plush, after-hours.",
    description: "Black cherry and Turkish rose wrapped in praline, patchouli and smoked vanilla. A deep evening signature for the woman who arrives late and leaves an impression.",
    notes: { top: ["Black Cherry", "Saffron"], heart: ["Turkish Rose", "Violet Leaf"], base: ["Praline", "Patchouli", "Smoked Vanilla"] },
    intensity: 5, longevity: "10–12 hrs", occasion: "Evening · Fall & Winter",
    palette: ["#ecc6c8", "#c48e98"], cap: "gold", bestseller: true,
  },
  {
    id: "somehow-in-love", image: "somehowscents-assets/somehow-in-love.webp?v=2", square: true,
    gallery: [
      { src: "somehowscents-assets/products/somehow-in-love-angled.webp", alt: "Somehow In Love bottle lying at an angle on a warm clay background" },
      { src: "somehowscents-assets/products/somehow-in-love-open.webp", alt: "Somehow In Love with its gold cap off, showing the gold spray nozzle" },
      { src: "somehowscents-assets/products/somehow-in-love-label.webp", alt: "Close-up of the cream and gold Somehow In Love label: Eau de Parfum for women, 30 mL" },
      { src: "somehowscents-assets/products/somehow-in-love-three-quarter.webp", alt: "Somehow In Love bottle from a three-quarter angle" },
    ],
    keys: "Fruity • Floral • Fresh", name: "Somehow In Love", gender: "women", family: "Fruity Floral",
    tagline: "Butterflies, bottled.", mood: "Bright, flirtatious, effortless.",
    description: "Juicy lychee and blood orange open onto freesia and peony petals, settling into a soft trail of sheer musk and cedar. Light on its feet and impossible not to smile in.",
    notes: { top: ["Lychee", "Blood Orange"], heart: ["Freesia", "Peony"], base: ["Sheer Musk", "Virginia Cedar"] },
    intensity: 2, longevity: "6–8 hrs", occasion: "Daytime · Spring · Brunch",
    palette: ["#f8cdb8", "#e79a7e"], cap: "gold",
  },
  {
    id: "somehow-divine", image: "somehowscents-assets/somehow-divine.webp?v=2", square: true,
    gallery: [
      { src: "somehowscents-assets/products/somehow-divine-angled.webp", alt: "Somehow Divine bottle lying at an angle on a warm clay background" },
      { src: "somehowscents-assets/products/somehow-divine-open.webp", alt: "Somehow Divine with its gold cap off, showing the gold spray nozzle" },
      { src: "somehowscents-assets/products/somehow-divine-label.webp", alt: "Close-up of the cream and gold Somehow Divine label: Eau de Parfum for women, 30 mL" },
      { src: "somehowscents-assets/products/somehow-divine-three-quarter.webp", alt: "Somehow Divine bottle from a three-quarter angle" },
    ],
    keys: "Amber • Neroli • Warm", name: "Somehow Divine", gender: "women", family: "Amber Floral",
    tagline: "Sunlight caught on bare shoulders.", mood: "Warm, glowing, radiant.",
    description: "Orange blossom and solar neroli melt into honeyed amber and vanilla orchid. It wears like the last hour of light — golden, flattering, impossible to rush.",
    notes: { top: ["Bergamot", "Neroli"], heart: ["Orange Blossom", "Tiaré Flower"], base: ["Amber", "Vanilla Orchid", "Sandalwood"] },
    intensity: 3, longevity: "8–10 hrs", occasion: "Summer · Vacation · Special occasions",
    palette: ["#f7e6c4", "#dcb984"], cap: "gold",
  },

  // ========== HIM ==========
  {
    id: "somehow-familiar", image: "somehowscents-assets/somehow-familiar.webp?v=2", square: true,
    // Extra photos for the product page gallery (shown after the main image)
    gallery: [
      { src: "somehowscents-assets/products/somehow-familiar-angled.webp", alt: "Somehow Familiar bottle lying at an angle on a warm clay background" },
      { src: "somehowscents-assets/products/somehow-familiar-open.webp", alt: "Somehow Familiar with its black cap off, showing the gold spray nozzle" },
      { src: "somehowscents-assets/products/somehow-familiar-label.webp", alt: "Close-up of the black and gold Somehow Familiar label: Eau de Parfum for men, 30 mL" },
      { src: "somehowscents-assets/products/somehow-familiar-three-quarter.webp", alt: "Somehow Familiar bottle from a three-quarter angle" },
    ],
    keys: "Fresh • Lavender • Woody", name: "Somehow Familiar", gender: "men", family: "Aromatic Woody",
    tagline: "You’ve never met. It feels like you have.", mood: "Magnetic, clean, confident.",
    description: "Cool bergamot and cardamom over a heart of lavender and vetiver, grounded by ambroxan and smooth cedar. A modern signature that reads as instantly trustworthy — and strangely unforgettable.",
    notes: { top: ["Calabrian Bergamot", "Green Cardamom"], heart: ["French Lavender", "Haitian Vetiver"], base: ["Ambroxan", "Atlas Cedar", "Grey Musk"] },
    intensity: 3, longevity: "8–10 hrs", occasion: "Everyday · Office · Date",
    palette: ["#3b3734", "#121110"], cap: "black", bestseller: true,
  },
  {
    id: "somehow-untamed", image: "somehowscents-assets/somehow-untamed.webp?v=2", square: true,
    gallery: [
      { src: "somehowscents-assets/products/somehow-untamed-angled.webp", alt: "Somehow Untamed bottle lying at an angle on a warm clay background" },
      { src: "somehowscents-assets/products/somehow-untamed-open.webp", alt: "Somehow Untamed with its black cap off, showing the gold spray nozzle" },
      { src: "somehowscents-assets/products/somehow-untamed-label.webp", alt: "Close-up of the black and gold Somehow Untamed label: Eau de Parfum for men, 30 mL" },
      { src: "somehowscents-assets/products/somehow-untamed-three-quarter.webp", alt: "Somehow Untamed bottle from a three-quarter angle" },
    ],
    keys: "Smoky • Woody • Spicy", name: "Somehow Untamed", gender: "men", family: "Smoky Woody",
    tagline: "What’s left after the fire.", mood: "Warm, rugged, grounded.",
    description: "Birch smoke and pink peppercorn smoulder over guaiac wood and a soft amber glow. Fireside warmth with a polished edge — strength without the noise.",
    notes: { top: ["Pink Peppercorn", "Elemi"], heart: ["Birch Smoke", "Guaiac Wood"], base: ["Vetiver", "Amber", "Labdanum"] },
    intensity: 4, longevity: "9–11 hrs", occasion: "Evening · Cold weather",
    palette: ["#4a423b", "#1d1916"], cap: "black",
  },
  {
    id: "somehow-midnight", image: "somehowscents-assets/somehow-midnight.webp?v=2", square: true,
    gallery: [
      { src: "somehowscents-assets/products/somehow-midnight-angled.webp", alt: "Somehow Midnight bottle lying at an angle on a warm clay background" },
      { src: "somehowscents-assets/products/somehow-midnight-open.webp", alt: "Somehow Midnight with its black cap off, showing the gold spray nozzle" },
      { src: "somehowscents-assets/products/somehow-midnight-label.webp", alt: "Close-up of the black and gold Somehow Midnight label: Eau de Parfum for men, 30 mL" },
      { src: "somehowscents-assets/products/somehow-midnight-three-quarter.webp", alt: "Somehow Midnight bottle from a three-quarter angle" },
    ],
    keys: "Tobacco • Plum • Vanilla", name: "Somehow Midnight", gender: "men", family: "Oriental Spicy",
    tagline: "Nothing good happens before midnight.", mood: "Dark, smooth, magnetic.",
    description: "Black pepper and plum ignite over smoked tobacco leaf and benzoin, finished with soft leather and bourbon vanilla. Built for late nights, low light and close conversation.",
    notes: { top: ["Black Pepper", "Plum"], heart: ["Tobacco Leaf", "Cinnamon Bark"], base: ["Soft Leather", "Benzoin", "Bourbon Vanilla"] },
    intensity: 5, longevity: "10–12 hrs", occasion: "Night out · Fall & Winter",
    palette: ["#2f4361", "#111a2a"], cap: "black", bestseller: true,
  },
  {
    id: "somehow-distant", image: "somehowscents-assets/somehow-distant.webp?v=2", square: true,
    gallery: [
      { src: "somehowscents-assets/products/somehow-distant-angled.webp", alt: "Somehow Distant bottle lying at an angle on a warm clay background" },
      { src: "somehowscents-assets/products/somehow-distant-open.webp", alt: "Somehow Distant with its black cap off, showing the gold spray nozzle" },
      { src: "somehowscents-assets/products/somehow-distant-label.webp", alt: "Close-up of the black and gold Somehow Distant label: Eau de Parfum for men, 30 mL" },
      { src: "somehowscents-assets/products/somehow-distant-three-quarter.webp", alt: "Somehow Distant bottle from a three-quarter angle" },
    ],
    keys: "Marine • Citrus • Sage", name: "Somehow Distant", gender: "men", family: "Fresh Aquatic",
    tagline: "Salt air, loose collar, nowhere to be.", mood: "Fresh, relaxed, sun-washed.",
    description: "Sea spray and grapefruit zest crash into sage and mineral driftwood. Easy, salt-on-skin freshness that never tips into generic — the scent of a horizon you haven’t reached yet.",
    notes: { top: ["Grapefruit", "Sea Spray"], heart: ["Clary Sage", "Geranium"], base: ["Driftwood", "Mineral Musk", "Ambergris Accord"] },
    intensity: 2, longevity: "6–8 hrs", occasion: "Daytime · Summer · Gym",
    palette: ["#e9d8ae", "#b99a5e"], cap: "black",
  },
  {
    id: "somehow-forbidden", image: "somehowscents-assets/somehow-forbidden.webp?v=2", square: true,
    gallery: [
      { src: "somehowscents-assets/products/somehow-forbidden-angled.webp", alt: "Somehow Forbidden bottle lying at an angle on a warm clay background" },
      { src: "somehowscents-assets/products/somehow-forbidden-open.webp", alt: "Somehow Forbidden with its black cap off, showing the gold spray nozzle" },
      { src: "somehowscents-assets/products/somehow-forbidden-label.webp", alt: "Close-up of the black and gold Somehow Forbidden label: Eau de Parfum for men, 30 mL" },
      { src: "somehowscents-assets/products/somehow-forbidden-three-quarter.webp", alt: "Somehow Forbidden bottle from a three-quarter angle" },
    ],
    keys: "Leather • Oud • Amber", name: "Somehow Forbidden", gender: "men", family: "Amber Leather",
    tagline: "Some rules were made for breaking.", mood: "Bold, opulent, dangerous.",
    description: "Saffron and dark rum open onto a smouldering heart of leather and oud accord, sinking into resinous amber and labdanum. Rich, confident and meant to be noticed.",
    notes: { top: ["Saffron", "Dark Rum"], heart: ["Leather", "Oud Accord"], base: ["Dark Amber", "Labdanum", "Patchouli"] },
    intensity: 5, longevity: "10–12 hrs", occasion: "Evening · Special occasions",
    palette: ["#a8643a", "#4a2614"], cap: "black",
  },
];
