// --- E-Commerce Database ---
const products = [
  {
    id: "goddess-ring",
    category: "jewelry",
    sub: "rings",
    title: "The Goddess Ring",
    price: 180.00,
    desc: "A luminous circle for everyday strength.",
    longDesc: "Forged in the quiet stillness of the North, The Goddess Ring represents the inner strength we carry inside. Hand-finished in solid sterling silver (925) or plated with 24k gold, its organic, textured surface reflects the natural ripples of frozen rivers. Wear it as a daily reminder of your own resilience.",
    material: "925 Sterling Silver / 24k Gold Plating",
    sizes: ["5 (15.7mm)", "6 (16.5mm)", "7 (17.3mm)", "8 (18.1mm)", "9 (19.0mm)"],
    images: ["assets/goddess_ring.png", "media-gold"]
  },
  {
    id: "shield-necklace",
    category: "jewelry",
    sub: "necklaces",
    title: "The Shield Necklace",
    price: 240.00,
    desc: "Layered protection with a minimal silhouette and softened edges.",
    longDesc: "Inspired by ancient talisman shields of Scandinavia, this necklace provides a symbolic barrier of quiet protection. Hand-crafted with raw, hammer-textured edges and a polished center face, it hangs elegantly on a 50cm silver chain.",
    material: "925 Sterling Silver",
    sizes: [],
    images: ["media-forest", "media-silver"]
  },
  {
    id: "water-ring",
    category: "jewelry",
    sub: "rings",
    title: "The Water Ring",
    price: 165.00,
    desc: "Fluid waves and cool metallic reflections.",
    longDesc: "Formed to mimic the liquid state of pure water. Smooth waves rise and fall along the band, creating metallic reflections as it moves in the light. Each wave is hand-polished to mirror quality.",
    material: "925 Sterling Silver",
    sizes: ["6 (16.5mm)", "7 (17.3mm)", "8 (18.1mm)"],
    images: ["media-silver", "media-frost"]
  },
  {
    id: "skadi-earrings",
    category: "jewelry",
    sub: "earrings",
    title: "Skadi Earrings",
    price: 210.00,
    desc: "Soft sculptural drops shaped by winter wind.",
    longDesc: "Named after Skadi, the Norse goddess of winter. These earrings capture the fluid elegance of melting icicles, suspended in a frozen sculptural drop. Extremely lightweight despite their solid presence.",
    material: "925 Sterling Silver",
    sizes: [],
    images: ["media-stone", "media-frost"]
  },
  {
    id: "nebula-necklace",
    category: "jewelry",
    sub: "necklaces",
    title: "Nebula Necklace",
    price: 295.00,
    desc: "A celestial line of light for infinite evenings.",
    longDesc: "A row of tiny textured organic silver spheres, representing star clusters. Interspersed with white crystals that catch firelight and sunlight alike.",
    material: "925 Sterling Silver / Premium Zirconia",
    sizes: [],
    images: ["media-ivory", "media-gold"]
  },
  {
    id: "vindra-leather-bag",
    category: "extras",
    sub: "leather",
    title: "Vindra Leather Bag",
    price: 360.00,
    desc: "Hand-finished leather with a quiet structure.",
    longDesc: "Crafted from locally-sourced vegetable tanned Swedish leather. Features custom solid brass fittings forged in our workshop, adjustable strap, and an internal pocket for your notebook.",
    material: "Swedish Vegetable Tanned Leather / Brass",
    sizes: [],
    images: ["media-brown", "media-earth"]
  },
  {
    id: "frost-bracelet",
    category: "jewelry",
    sub: "bracelets",
    title: "Frost Bracelet",
    price: 145.00,
    desc: "Clean lines with a cool frost texture.",
    longDesc: "A thin, rigid cuff bracelet with a frosted, sparkling texture that mimics frost crystals forming on glass. Easily adjustable for a perfect wrist fit.",
    material: "925 Sterling Silver",
    sizes: [],
    images: ["media-frost", "media-silver"]
  },
  {
    id: "origin-armcuff",
    category: "jewelry",
    sub: "armcuffs",
    title: "Origin Armcuff",
    price: 220.00,
    desc: "A statement piece inspired by stone and roots.",
    longDesc: "Worn high on the upper arm, the Origin Armcuff is a bold statement of connection to the earth. Its rough bark-like texture is hand-carved in wax and cast in silver.",
    material: "925 Sterling Silver",
    sizes: ["Small (22cm)", "Medium (25cm)", "Large (28cm)"],
    images: ["media-earth", "media-stone"]
  },
  {
    id: "moon-vessel-ring",
    category: "jewelry",
    sub: "rings",
    title: "Moon Vessel Ring",
    price: 175.00,
    desc: "A curved crater cup holding silver light.",
    longDesc: "Featuring a hollowed bowl that captures shadows and reflects moonlight. The interior is plated with fine silver dust to create a high-glow surface.",
    material: "925 Sterling Silver / Fine Silver Dust",
    sizes: ["5 (15.7mm)", "6 (16.5mm)", "7 (17.3mm)", "8 (18.1mm)"],
    images: ["media-silver", "media-stone"]
  },
  {
    id: "birch-pendant",
    category: "jewelry",
    sub: "necklaces",
    title: "Birch Pendant",
    price: 260.00,
    desc: "Forged texture matching northern birch bark.",
    longDesc: "A cylindrical silver pendant capturing the unique lines, cuts, and peeling layers of birch tree bark. Hung on a long heavy link chain.",
    material: "925 Sterling Silver",
    sizes: [],
    images: ["media-forest", "media-brown"]
  },
  {
    id: "silent-echo-cuff",
    category: "jewelry",
    sub: "bracelets",
    title: "Silent Echo Cuff",
    price: 240.00,
    desc: "A wide silver wrist cuff with high polishing.",
    longDesc: "A solid, wide statement cuff. The metal is heated and cooled repeatedly to achieve an antique grey fire-scale finish on the inside, with mirror-grade polishing on the outside.",
    material: "925 Sterling Silver",
    sizes: [],
    images: ["media-earth", "media-silver"]
  },
  {
    id: "sun-thread-necklace",
    category: "jewelry",
    sub: "necklaces",
    title: "Sun Thread Necklace",
    price: 320.00,
    desc: "Solid gold threads woven by hand.",
    longDesc: "A delicate, shimmering chain containing thin threads of 9k solid gold woven together. Catches the light like sunbeams on water.",
    material: "9k Solid Yellow Gold",
    sizes: [],
    images: ["media-gold", "media-ivory"]
  },
  {
    id: "stone-path-ring",
    category: "jewelry",
    sub: "rings",
    title: "Stone Path Ring",
    price: 150.00,
    desc: "Interlocking stone shapes around the band.",
    longDesc: "A band carved to represent paving stones in ancient forest paths. Textured crevices lie between polished raised stones.",
    material: "925 Sterling Silver",
    sizes: ["6 (16.5mm)", "7 (17.3mm)", "8 (18.1mm)", "9 (19.0mm)"],
    images: ["media-stone", "media-earth"]
  },
  
  // Photo Prints
  {
    id: "northern-lights-print",
    category: "prints",
    sub: "vertical",
    title: "Northern Lights Fine-Art Print",
    price: 90.00,
    desc: "Aurora Borealis over snowy Swedish pines.",
    longDesc: "A premium fine-art photography print capturing the green aurora borealis dancing over a snowy pine forest. Printed on heavyweight, acid-free museum-grade paper.",
    material: "Fine-art matte archival paper (250gsm)",
    sizes: ["30x40 cm", "50x70 cm", "70x100 cm"],
    images: ["assets/aurora_print.png", "media-frost"]
  },
  {
    id: "frozen-lake-print",
    category: "prints",
    sub: "horizontal",
    title: "Frozen Lake Fine-Art Print",
    price: 95.00,
    desc: "Deep blue crack lines in mountain ice.",
    longDesc: "Landscape print capturing the deep fractures and clear blue columns of ice on Lake Anundsjö. Sharp textures and deep, quiet blues.",
    material: "Fine-art matte archival paper (250gsm)",
    sizes: ["40x30 cm", "70x50 cm", "100x70 cm"],
    images: ["media-frost", "media-silver"]
  },
  {
    id: "silent-forest-print",
    category: "prints",
    sub: "square",
    title: "Silent Forest Fine-Art Print",
    price: 85.00,
    desc: "Mist rolling through winter birch trees.",
    longDesc: "A square crop photograph showing early morning mist weaving through white birch tree trunks. Soft, monochrome tones.",
    material: "Fine-art matte archival paper (250gsm)",
    sizes: ["30x30 cm", "50x50 cm", "70x70 cm"],
    images: ["media-stone", "media-ivory"]
  },

  // Music
  {
    id: "songs-north-cd",
    category: "music",
    sub: "cd",
    title: "Songs of the North CD",
    price: 25.00,
    desc: "Jonna's debut folk album on CD.",
    longDesc: "Includes Jonna's famous kulning (herd-calling) vocal tracks and traditional Swedish forest melodies. Packaged in a cardboard digipak with an 8-page photo booklet.",
    material: "Compact Disc & Digital Download",
    sizes: [],
    images: ["media-forest", "media-stone"]
  },
  {
    id: "songs-north-vinyl",
    category: "music",
    sub: "vinyl",
    title: "Songs of the North Vinyl (Limited)",
    price: 48.00,
    desc: "180g heavy forest green vinyl record.",
    longDesc: "A collector's edition double vinyl, pressed on translucent forest green wax. Features gatefold packaging and a lyric/art book.",
    material: "180g Translucent Green Vinyl Double LP",
    sizes: [],
    images: ["media-earth", "media-forest"]
  },

  // Extras
  {
    id: "clay-mug-ceramic",
    category: "extras",
    sub: "ceramic",
    title: "Hand-thrown Clay Mug",
    price: 55.00,
    desc: "Rustic speckled ceramic coffee mug.",
    longDesc: "Thrown on the wheel in our Sollefteå studio. Covered in a satin-matte white glaze that reveals the earthy iron speckles in the local Swedish clay.",
    material: "Swedish Stoneware Clay / Food-safe Glaze",
    sizes: [],
    images: ["media-stone", "media-earth"]
  },
  {
    id: "gift-card",
    category: "jewelry",
    sub: "gift-card",
    title: "Atelier Gift Card",
    price: 100.00,
    desc: "Send a gift card directly to a loved one.",
    longDesc: "Gift cards are delivered by email and contain instructions to redeem them at checkout. Our gift cards have no additional processing fees.",
    material: "Digital Gift Voucher",
    sizes: ["$50 Gift Card", "$100 Gift Card", "$250 Gift Card"],
    images: ["media-ivory", "media-gold"]
  }
];

// --- Blog Database ---
const blogPosts = [
  {
    id: "winter-ice-morning",
    category: "Photography",
    date: "November 12, 2025",
    title: "A winter morning with ice on the lake",
    excerpt: "The first frost has finally settled on Lake Anundsjö. Early this morning, I walked down to the water with my camera to capture the clear geometric crystal formations before the sun rose...",
    image: "assets/aurora_print.png"
  },
  {
    id: "magic-forest-quiet",
    category: "Stories",
    date: "October 24, 2025",
    title: "Seeking the silence of the deep forest",
    excerpt: "In the rush of the autumn seasons, finding moments of absolute silence becomes essential. Here is a video from my hike deep into the pine reserves where only the wind and the birds speak...",
    image: "assets/jonna_jinton.png"
  },
  {
    id: "painting-release-autumn",
    category: "Art",
    date: "September 05, 2025",
    title: "Behind the Autumn Solstice painting collection",
    excerpt: "For the past three months, my studio has been filled with the scent of oil paint and pine needles. The new canvas series is inspired by the transition of forest colors from bright green to blazing gold...",
    image: "assets/goddess_ring.png"
  }
];

// --- Global UI State ---
let currentRoute = "home";
let currentFilter = "all";
let currentProductId = null;
let currentCurrency = "USD";

const currencyRates = {
  USD: { rate: 1.00, symbol: "$" },
  EUR: { rate: 0.92, symbol: "€" },
  SEK: { rate: 10.50, symbol: "kr " }
};

let cart = [
  { id: "goddess-ring", qty: 1, options: { size: "6 (16.5mm)" }, price: 180.00 },
  { id: "skadi-earrings", qty: 1, options: {}, price: 210.00 }
];

// --- DOM References ---
const header = document.getElementById("siteHeader");
const mobileToggle = document.getElementById("mobileToggle");
const mobileNav = document.getElementById("mobileNav");
const cartTrigger = document.getElementById("cartTrigger");
const cartDrawer = document.getElementById("cartDrawer");
const searchToggle = document.getElementById("searchToggle");
const searchOverlay = document.getElementById("searchOverlay");
const drawerOverlay = document.getElementById("drawerOverlay");
const closeTriggers = document.querySelectorAll(".close-trigger");
const cartCount = document.getElementById("cartCount");
const currencySelect = document.getElementById("currencySelect");

// --- Currency Formatter Helper ---
function formatPrice(amountInUSD) {
  const settings = currencyRates[currentCurrency];
  const converted = (amountInUSD * settings.rate).toFixed(2);
  return `${settings.symbol}${converted}`;
}

// --- Dynamic Color Gradients Loader ---
function applyMediaBackground(node, label, customImg = null) {
  if (customImg) {
    node.style.backgroundImage = `url('${customImg}')`;
    node.style.backgroundSize = "cover";
    node.style.backgroundPosition = "center";
    return;
  }
  const artPalettes = {
    goddess: ["#f5ead9", "#b28b63", "#2f2721"],
    shield: ["#d1d8c7", "#73806a", "#232824"],
    water: ["#eff4f4", "#c3d0cf", "#6a7577"],
    skadi: ["#efe6db", "#b5a28e", "#4a433d"],
    nebula: ["#f3efe7", "#cabca6", "#4f453e"],
    bag: ["#e0c4a1", "#a27b52", "#392c24"],
    bracelet: ["#ecf0ef", "#b6c1c0", "#616d6c"],
    armcuff: ["#e1d0b7", "#a68058", "#40342b"],
    "moon-vessel-ring": ["#ece7e0", "#c0b7ac", "#665e58"],
    "birch-pendant": ["#b0b7a5", "#65705f", "#202622"],
    "silent-echo-cuff": ["#d4c2a6", "#8a6d4b", "#3c3329"],
    "sun-thread-necklace": ["#d8c2a7", "#957a57", "#392c24"],
    "stone-path-ring": ["#cec2b3", "#9d8f82", "#4f463f"]
  };
  const [start, mid, end] = artPalettes[label] || artPalettes.goddess;
  const svg = encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${start}"/>
          <stop offset="55%" stop-color="${mid}"/>
          <stop offset="100%" stop-color="${end}"/>
        </linearGradient>
        <filter id="b">
          <feGaussianBlur stdDeviation="12"/>
        </filter>
      </defs>
      <rect width="1200" height="1200" fill="url(#g)"/>
      <circle cx="240" cy="240" r="180" fill="#ffffff" fill-opacity=".25" filter="url(#b)"/>
      <circle cx="930" cy="380" r="240" fill="#566055" fill-opacity=".22" filter="url(#b)"/>
      <text x="84" y="1100" fill="#ffffff" fill-opacity=".24" font-family="Georgia, serif" font-size="54" letter-spacing="8">${label.toUpperCase()}</text>
    </svg>
  `);
  node.style.backgroundImage = `linear-gradient(140deg, ${start}, ${mid} 58%, ${end}), url("data:image/svg+xml,${svg}")`;
}

// --- Cart System ---
function renderCart() {
  const itemsContainer = document.querySelector(".drawer-items");
  const subtotalEl = document.querySelector(".drawer-summary strong");
  
  if (!itemsContainer) return;
  itemsContainer.innerHTML = "";
  
  let subtotal = 0;
  let itemCount = 0;
  
  cart.forEach((item, index) => {
    const prod = products.find(p => p.id === item.id);
    if (!prod) return;
    
    subtotal += item.price * item.qty;
    itemCount += item.qty;
    
    const article = document.createElement("article");
    article.className = "drawer-item";
    
    const thumb = document.createElement("div");
    thumb.className = "drawer-thumb";
    const customImg = prod.images[0].endsWith(".png") ? prod.images[0] : null;
    applyMediaBackground(thumb, prod.id, customImg);
    
    const body = document.createElement("div");
    body.style.display = "flex";
    body.style.justifyContent = "space-between";
    body.style.alignItems = "center";
    body.style.width = "100%";
    
    let optionsText = "";
    if (item.options.size) optionsText = ` (${item.options.size})`;
    if (item.options.addons && item.options.addons.length > 0) {
      optionsText += ` + ${item.options.addons.join(", ")}`;
    }
    
    body.innerHTML = `
      <div>
        <h3 style="margin:0;font-size:0.95rem;">${prod.title}${optionsText}</h3>
        <p style="margin:4px 0 0;font-size:0.85rem;color:var(--muted)">Qty ${item.qty} · ${formatPrice(item.price)}</p>
      </div>
      <button class="remove-cart-item" data-index="${index}" style="background:none;border:0;color:var(--muted);cursor:pointer;font-size:1.1rem">✕</button>
    `;
    
    article.appendChild(thumb);
    article.appendChild(body);
    itemsContainer.appendChild(article);
  });
  
  cartCount.textContent = String(itemCount);
  subtotalEl.textContent = formatPrice(subtotal);
  
  // Attach remove handlers
  document.querySelectorAll(".remove-cart-item").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.target.dataset.index, 10);
      cart.splice(idx, 1);
      renderCart();
    });
  });
}

// --- Navigation Router (SPA) ---
function navigateTo(route, filter = "all", productId = null) {
  currentRoute = route;
  currentFilter = filter || "all";
  currentProductId = productId;
  
  // Close menu and drawers
  mobileNav.hidden = true;
  mobileToggle.setAttribute("aria-expanded", "false");
  closeState(cartDrawer, drawerOverlay);
  closeState(searchOverlay, drawerOverlay);
  
  // Hide all views
  document.querySelectorAll(".page-view").forEach(view => {
    view.hidden = true;
  });
  
  // Show target view and load dynamic content
  if (route === "home") {
    document.getElementById("view-home").hidden = false;
  } else if (route === "jewelry" || route === "prints" || route === "music" || route === "extras") {
    renderCategoryPage(route, currentFilter);
    document.getElementById("view-category").hidden = false;
  } else if (route === "product") {
    renderProductDetailPage(productId);
    document.getElementById("view-product-detail").hidden = false;
  } else if (route === "art") {
    document.getElementById("view-art").hidden = false;
  } else if (route === "blog") {
    renderBlogPage();
    document.getElementById("view-blog").hidden = false;
  } else if (route === "collaborations") {
    document.getElementById("view-collaborations").hidden = false;
    // apply styles for bottles
    document.querySelectorAll(".collab-bottle-grid .bottle-media").forEach(el => {
      if (el.classList.contains("media-forest")) applyMediaBackground(el, "shield");
      if (el.classList.contains("media-frost")) applyMediaBackground(el, "bracelet");
      if (el.classList.contains("media-gold")) applyMediaBackground(el, "goddess");
      if (el.classList.contains("media-silver")) applyMediaBackground(el, "water");
    });
  } else if (route === "store") {
    document.getElementById("view-store").hidden = false;
  } else if (route === "about") {
    document.getElementById("view-about").hidden = false;
  } else if (route === "social") {
    document.getElementById("view-social").hidden = false;
  }
  
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// --- Category Page Renderer ---
function renderCategoryPage(category, filter) {
  const categoryTitle = document.getElementById("categoryTitle");
  const categoryBreadcrumb = document.getElementById("categoryBreadcrumb");
  const productCount = document.getElementById("productCount");
  const categoryFilterList = document.getElementById("categoryFilterList");
  const productGrid = document.getElementById("categoryProductGrid");
  
  // Setup labels
  let titleStr = category.charAt(0).toUpperCase() + category.slice(1);
  if (category === "prints") titleStr = "Photo Prints";
  categoryTitle.textContent = titleStr;
  categoryBreadcrumb.textContent = titleStr;
  
  // Filter products
  let filtered = products.filter(p => p.category === category);
  if (filter !== "all") {
    filtered = filtered.filter(p => p.sub === filter);
  }
  
  // Sort products based on sort select
  const sortBy = document.getElementById("sortSelect").value;
  if (sortBy === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  }
  
  productCount.textContent = String(filtered.length);
  
  // Populate filter sidebar
  categoryFilterList.innerHTML = `
    <li class="${filter === "all" ? "active" : ""}"><a href="#" data-route="${category}" data-filter="all">All ${titleStr}</a></li>
  `;
  // Collect unique subcategories
  const subs = [...new Set(products.filter(p => p.category === category).map(p => p.sub))];
  subs.forEach(sub => {
    const subLabel = sub.charAt(0).toUpperCase() + sub.slice(1);
    categoryFilterList.innerHTML += `
      <li class="${filter === sub ? "active" : ""}"><a href="#" data-route="${category}" data-filter="${sub}">${subLabel}</a></li>
    `;
  });
  
  // Populate product grid
  productGrid.innerHTML = "";
  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--muted); padding: 40px 0;">No products found in this category.</p>`;
    return;
  }
  
  filtered.forEach(prod => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.productId = prod.id;
    
    const media = document.createElement("div");
    media.className = "product-media";
    const customImg = prod.images[0].endsWith(".png") ? prod.images[0] : null;
    applyMediaBackground(media, prod.id, customImg);
    
    card.appendChild(media);
    
    const body = document.createElement("div");
    body.className = "product-body";
    body.innerHTML = `
      <h3>${prod.title}</h3>
      <p class="price">${formatPrice(prod.price)}</p>
      <p>${prod.desc}</p>
      <button class="text-button view-product" data-product-id="${prod.id}">Select options</button>
    `;
    card.appendChild(body);
    productGrid.appendChild(card);
  });
}

// --- Product Detail Page Renderer ---
function renderProductDetailPage(productId) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;
  
  // Setup breadcrumbs
  document.getElementById("detailProductBreadcrumb").textContent = prod.title;
  const catEl = document.getElementById("detailCategoryLink");
  catEl.textContent = prod.category.charAt(0).toUpperCase() + prod.category.slice(1);
  catEl.dataset.route = prod.category;
  catEl.dataset.filter = "all";
  
  // Title & Price
  document.getElementById("detailTitle").textContent = prod.title;
  document.getElementById("detailPrice").textContent = formatPrice(prod.price);
  document.getElementById("detailDescShort").textContent = prod.desc;
  document.getElementById("detailLongDesc").innerHTML = `
    <p>${prod.longDesc}</p>
    <p><strong>Material Specifications:</strong> ${prod.material}</p>
  `;
  
  // Render Gallery Images
  const mainImgContainer = document.getElementById("detailMainImageContainer");
  const thumbnails = document.getElementById("detailThumbnails");
  
  thumbnails.innerHTML = "";
  mainImgContainer.innerHTML = "";
  
  prod.images.forEach((imgSrc, idx) => {
    const thumbBtn = document.createElement("button");
    thumbBtn.type = "button";
    thumbBtn.className = `thumb-btn ${idx === 0 ? "active" : ""}`;
    thumbBtn.dataset.index = idx;
    
    const isFile = imgSrc.endsWith(".png");
    applyMediaBackground(thumbBtn, prod.id, isFile ? imgSrc : null);
    
    thumbnails.appendChild(thumbBtn);
    
    // Add event click to swap main image
    thumbBtn.addEventListener("click", () => {
      document.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
      thumbBtn.classList.add("active");
      
      mainImgContainer.innerHTML = "";
      const mainImg = document.createElement("div");
      mainImg.style.width = "100%";
      mainImg.style.height = "100%";
      applyMediaBackground(mainImg, prod.id, isFile ? imgSrc : null);
      mainImgContainer.appendChild(mainImg);
    });
  });
  
  // Default first main image
  const firstMainImg = document.createElement("div");
  firstMainImg.style.width = "100%";
  firstMainImg.style.height = "100%";
  const firstIsFile = prod.images[0].endsWith(".png");
  applyMediaBackground(firstMainImg, prod.id, firstIsFile ? prod.images[0] : null);
  mainImgContainer.appendChild(firstMainImg);
  
  // Sizes Selection Dropdown
  const sizeRow = document.getElementById("sizeSelectorRow");
  const sizeSelect = document.getElementById("detailSizeSelect");
  sizeSelect.innerHTML = "";
  
  if (prod.sizes && prod.sizes.length > 0) {
    sizeRow.hidden = false;
    prod.sizes.forEach(size => {
      const opt = document.createElement("option");
      opt.value = size;
      opt.textContent = size;
      sizeSelect.appendChild(opt);
    });
  } else {
    sizeRow.hidden = true;
  }
  
  // Reset Form controls
  document.getElementById("detailQty").value = "1";
  document.getElementById("addonPolishingCloth").checked = false;
  document.getElementById("addonGiftWrap").checked = false;
  
  // Setup Add to Cart submission
  const form = document.getElementById("productForm");
  form.onsubmit = (e) => {
    e.preventDefault();
    const qty = parseInt(document.getElementById("detailQty").value, 10);
    const size = sizeRow.hidden ? null : sizeSelect.value;
    
    let itemPrice = prod.price;
    const selectedAddons = [];
    
    if (document.getElementById("addonPolishingCloth").checked) {
      itemPrice += 4.00;
      selectedAddons.push("Polishing Cloth");
    }
    if (document.getElementById("addonGiftWrap").checked) {
      itemPrice += 6.70;
      selectedAddons.push("Gift Wrapping");
    }
    
    // Add to cart array
    const existing = cart.find(item => item.id === prod.id && item.options.size === size && JSON.stringify(item.options.addons) === JSON.stringify(selectedAddons));
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: prod.id,
        qty: qty,
        price: itemPrice,
        options: {
          size: size,
          addons: selectedAddons
        }
      });
    }
    
    renderCart();
    openState(cartDrawer, drawerOverlay);
  };
}

// --- Blog Page Renderer ---
function renderBlogPage() {
  const postsCol = document.getElementById("blogPostsColumn");
  if (!postsCol) return;
  postsCol.innerHTML = "";
  
  blogPosts.forEach(post => {
    const card = document.createElement("article");
    card.className = "blog-card";
    
    card.innerHTML = `
      <div class="blog-meta">${post.category} · ${post.date}</div>
      <h2>${post.title}</h2>
      <div class="blog-featured-img" style="background-image: url('${post.image}')"></div>
      <p>${post.excerpt}</p>
      <a href="#" class="btn btn-secondary read-blog-post" data-post-id="${post.id}">Read full story</a>
    `;
    postsCol.appendChild(card);
  });
  
  // Stub for blog post click
  document.querySelectorAll(".read-blog-post").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      alert("This blog post reader feature is currently offline. Stay tuned!");
    });
  });
}

// --- Drawer Overlay Helper Utilities ---
const openState = (element, overlay) => {
  element.classList.add("is-open");
  element.setAttribute("aria-hidden", "false");
  element.hidden = false;
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
};

const closeState = (element, overlay) => {
  element.classList.remove("is-open");
  element.setAttribute("aria-hidden", "true");
  element.hidden = true;
  overlay.hidden = true;
  document.body.style.overflow = "";
};

// --- Initial Action Bindings ---
window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
});

mobileToggle.addEventListener("click", () => {
  const isOpen = !mobileNav.hidden;
  mobileNav.hidden = isOpen;
  mobileToggle.setAttribute("aria-expanded", String(!isOpen));
});

cartTrigger.addEventListener("click", () => {
  closeState(searchOverlay, drawerOverlay);
  openState(cartDrawer, drawerOverlay);
});

searchToggle.addEventListener("click", () => {
  closeState(cartDrawer, drawerOverlay);
  openState(searchOverlay, drawerOverlay);
});

closeTriggers.forEach((button) => {
  button.addEventListener("click", () => {
    closeState(cartDrawer, drawerOverlay);
    closeState(searchOverlay, drawerOverlay);
  });
});

drawerOverlay.addEventListener("click", () => {
  closeState(cartDrawer, drawerOverlay);
  closeState(searchOverlay, drawerOverlay);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeState(cartDrawer, drawerOverlay);
    closeState(searchOverlay, drawerOverlay);
    mobileNav.hidden = true;
    mobileToggle.setAttribute("aria-expanded", "false");
  }
});

// Quantity selector button actions
document.getElementById("qtyMinus").addEventListener("click", () => {
  const input = document.getElementById("detailQty");
  const val = parseInt(input.value, 10);
  if (val > 1) input.value = String(val - 1);
});
document.getElementById("qtyPlus").addEventListener("click", () => {
  const input = document.getElementById("detailQty");
  const val = parseInt(input.value, 10);
  input.value = String(val + 1);
});

// Sort select change listener
document.getElementById("sortSelect").addEventListener("change", () => {
  if (currentRoute === "jewelry" || currentRoute === "prints" || currentRoute === "music" || currentRoute === "extras") {
    renderCategoryPage(currentRoute, currentFilter);
  }
});

// Currency select listener
currencySelect.addEventListener("change", (e) => {
  currentCurrency = e.target.value;
  
  // Re-render components that have prices
  renderCart();
  if (currentRoute === "jewelry" || currentRoute === "prints" || currentRoute === "music" || currentRoute === "extras") {
    renderCategoryPage(currentRoute, currentFilter);
  } else if (currentRoute === "product") {
    renderProductDetailPage(currentProductId);
  }
  
  // Update homepage product prices
  document.querySelectorAll(".product-card").forEach(card => {
    const prodId = card.dataset.productId;
    const prod = products.find(p => p.id === prodId);
    if (prod) {
      const priceEl = card.querySelector(".price");
      if (priceEl) priceEl.textContent = formatPrice(prod.price);
    }
  });
});

// --- Dynamic Route and View Selector Clicks ---
document.addEventListener("click", (e) => {
  const routeBtn = e.target.closest("[data-route]");
  if (routeBtn) {
    e.preventDefault();
    const route = routeBtn.dataset.route;
    const filter = routeBtn.dataset.filter;
    const productId = routeBtn.dataset.product;
    navigateTo(route, filter, productId);
    return;
  }
  
  const viewProductBtn = e.target.closest(".view-product");
  if (viewProductBtn) {
    e.preventDefault();
    const productId = viewProductBtn.dataset.productId;
    navigateTo("product", null, productId);
    return;
  }
});

// --- Initial Load Setup ---
document.addEventListener("DOMContentLoaded", () => {
  // Apply visual palettes for homepage products
  document.querySelectorAll(".product-grid .product-card").forEach(card => {
    const prodId = card.dataset.productId;
    const prod = products.find(p => p.id === prodId);
    const media = card.querySelector(".product-media");
    if (prod && media) {
      const customImg = prod.images[0].endsWith(".png") ? prod.images[0] : null;
      applyMediaBackground(media, prod.id, customImg);
    }
  });
  
  // Render favorites backgrounds
  document.querySelectorAll(".favorites-carousel .favorite-card").forEach(card => {
    const prodId = card.dataset.productId;
    const prod = products.find(p => p.id === prodId);
    const media = card.querySelector(".favorite-image");
    if (prod && media) {
      applyMediaBackground(media, prod.id);
    }
  });
  
  renderCart();
  navigateTo("home");
});
