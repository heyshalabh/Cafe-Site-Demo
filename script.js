/* =========================================================
   MUSAFIR CAFE — Editable Data & Interactive Features
   =========================================================
   Edit prices, descriptions, image URLs/paths, specials, and
   customer reviews right here in one organized place.
   ========================================================= */

const MENU_ITEMS = [
  // ---------- Chai & Beverages ----------
  {
    name: "Kulhad Chai",
    category: "chai",
    categoryLabel: "Chai & Beverages",
    price: "₹[PRICE]",
    badge: "Bestseller",
    description: "Signature spiced milk tea poured steaming hot into an earthen terracotta kulhad.",
    image: "assets/hero-chai.jpg"
  },
  {
    name: "Masala Chai",
    category: "chai",
    categoryLabel: "Chai & Beverages",
    price: "₹[PRICE]",
    badge: "",
    description: "Aromatic blend of Assam tea leaves simmered with cardamom, clove, and cinnamon.",
    image: "https://images.unsplash.com/photo-1625728684480-b2dff91cc5a9?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Adrak Chai",
    category: "chai",
    categoryLabel: "Chai & Beverages",
    price: "₹[PRICE]",
    badge: "House Fav",
    description: "Strong, comforting roadside-style tea infused with freshly crushed ginger root.",
    image: "assets/hero-chai.jpg"
  },
  {
    name: "Cold Coffee",
    category: "chai",
    categoryLabel: "Chai & Beverages",
    price: "₹[PRICE]",
    badge: "",
    description: "Thick, frothy café-style chilled coffee blended creamy and topped with cocoa.",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Hot Coffee",
    category: "chai",
    categoryLabel: "Chai & Beverages",
    price: "₹[PRICE]",
    badge: "",
    description: "Smooth, freshly whisked hot coffee with velvety foam for slow evenings.",
    image: "https://images.unsplash.com/photo-1703013132195-691ce55017c0?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Lemon Soda",
    category: "chai",
    categoryLabel: "Chai & Beverages",
    price: "₹[PRICE]",
    badge: "",
    description: "Fizzy masala-kissed nimbu soda with mint and black salt — instant refresher.",
    image: "https://images.unsplash.com/photo-1588625154565-0095dd17e483?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Fresh Lime Water",
    category: "chai",
    categoryLabel: "Chai & Beverages",
    price: "₹[PRICE]",
    badge: "",
    description: "Classic chilled shikanji with freshly squeezed lime, subtle spice, and ice.",
    image: "https://images.unsplash.com/photo-1588625154565-0095dd17e483?auto=format&fit=crop&w=900&q=80"
  },

  // ---------- Desi Food ----------
  {
    name: "Aloo Paratha",
    category: "desi",
    categoryLabel: "Desi Food",
    price: "₹[PRICE]",
    badge: "Must Try",
    description: "Golden tawa-roasted flatbread stuffed with spiced potatoes, butter, curd & pickle.",
    image: "assets/aloo-paratha.jpg"
  },
  {
    name: "Paneer Paratha",
    category: "desi",
    categoryLabel: "Desi Food",
    price: "₹[PRICE]",
    badge: "",
    description: "Hearty whole-wheat paratha generously filled with herbed cottage cheese & green chillies.",
    image: "assets/aloo-paratha.jpg"
  },
  {
    name: "Chole Bhature",
    category: "desi",
    categoryLabel: "Desi Food",
    price: "₹[PRICE]",
    badge: "Dhaba Classic",
    description: "Slow-simmered spicy chickpeas paired with two fluffy, golden puffed bhaturas.",
    image: "assets/chole-bhature.jpg"
  },
  {
    name: "Maggi",
    category: "desi",
    categoryLabel: "Desi Food",
    price: "₹[PRICE]",
    badge: "All-Time Fav",
    description: "Everyone’s favourite masala noodles cooked hot with crisp veggies and desi tadka.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Veg Sandwich",
    category: "desi",
    categoryLabel: "Desi Food",
    price: "₹[PRICE]",
    badge: "",
    description: "Toasted bread layered with fresh cucumber, tomato, potato, mint chutney & chaat masala.",
    image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Poha",
    category: "desi",
    categoryLabel: "Desi Food",
    price: "₹[PRICE]",
    badge: "",
    description: "Light, fluffy flattened rice tempered with curry leaves, peanuts, lemon & crisp sev.",
    image: "assets/chole-bhature.jpg"
  },

  // ---------- Snacks & Fast Food ----------
  {
    name: "French Fries",
    category: "snacks",
    categoryLabel: "Snacks & Fast Food",
    price: "₹[PRICE]",
    badge: "",
    description: "Crisp golden potato fries lightly salted and served with tangy tomato ketchup.",
    image: "https://images.unsplash.com/photo-1684243841385-18c29dd5ab29?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Peri Peri Fries",
    category: "snacks",
    categoryLabel: "Snacks & Fast Food",
    price: "₹[PRICE]",
    badge: "Spicy Kick",
    description: "Hot crispy fries tossed in bold smoky peri-peri seasoning with creamy dip.",
    image: "https://images.unsplash.com/photo-1734769853702-c7444c039c8c?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Veg Burger",
    category: "snacks",
    categoryLabel: "Snacks & Fast Food",
    price: "₹[PRICE]",
    badge: "",
    description: "Crispy herb-potato patty tucked in a toasted bun with crunchy slaw & house sauce.",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Cheese Sandwich",
    category: "snacks",
    categoryLabel: "Snacks & Fast Food",
    price: "₹[PRICE]",
    badge: "",
    description: "Crisp grilled sandwich overflowing with melted cheese, sweet corn & gentle herbs.",
    image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Momos",
    category: "snacks",
    categoryLabel: "Snacks & Fast Food",
    price: "₹[PRICE]",
    badge: "Evening Hit",
    description: "Steaming soft dumplings packed with seasoned veggies, served with fiery red chutney.",
    image: "assets/momos.jpg"
  },
  {
    name: "Pizza",
    category: "snacks",
    categoryLabel: "Snacks & Fast Food",
    price: "₹[PRICE]",
    badge: "",
    description: "Hand-baked crispy crust loaded with spiced tomato sauce, cheese & colourful veggies.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80"
  },

  // ---------- Sweet Treats ----------
  {
    name: "Brownie",
    category: "sweet",
    categoryLabel: "Sweet Treats",
    price: "₹[PRICE]",
    badge: "Warm & Gooey",
    description: "Rich, fudgy dark chocolate brownie served warm with a glossy chocolate drizzle.",
    image: "https://images.unsplash.com/photo-1608732220740-5b968fc85631?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Chocolate Shake",
    category: "sweet",
    categoryLabel: "Sweet Treats",
    price: "₹[PRICE]",
    badge: "Crowd Fav",
    description: "Thick, indulgent chilled milkshake blended with rich cocoa & chocolate syrup.",
    image: "https://images.unsplash.com/photo-1619158403521-ed9795026d47?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Ice Cream",
    category: "sweet",
    categoryLabel: "Sweet Treats",
    price: "₹[PRICE]",
    badge: "",
    description: "Creamy classic scoops drizzled with chocolate sauce to end your meal on a sweet note.",
    image: "https://images.unsplash.com/photo-1600239448128-917653c5bf77?auto=format&fit=crop&w=900&q=80"
  }
];

const SPECIALS = [
  {
    title: "Musafir Kulhad Chai",
    badge: "Signature",
    description: "Our signature slow-simmered adrak-elaichi chai poured high into a smoky earthen kulhad.",
    price: "₹[PRICE]",
    note: "Best when hot",
    image: "assets/hero-chai.jpg"
  },
  {
    title: "Butter Aloo Paratha",
    badge: "House Fav",
    description: "Crisp stuffed paratha crowned with melting white butter, fresh curd & tangy mango pickle.",
    price: "₹[PRICE]",
    note: "Desi comfort",
    image: "assets/aloo-paratha.jpg"
  },
  {
    title: "Dhaba Chole Bhature",
    badge: "Weekend Hit",
    description: "Bold, aromatic chickpea masala alongside two golden puffed bhaturas and pickled onions.",
    price: "₹[PRICE]",
    note: "Full plate joy",
    image: "assets/chole-bhature.jpg"
  },
  {
    title: "Street-Style Momos",
    badge: "Must Try",
    description: "Steaming soft veg dumplings paired with our punchy red garlic-chilli dipping chutney.",
    price: "₹[PRICE]",
    note: "Share with friends",
    image: "assets/momos.jpg"
  }
];

// Sample placeholder reviews — replace with real customer feedback
const REVIEWS = [
  {
    name: "[Guest Name 1]",
    role: "Regular Chai Visitor",
    rating: 5,
    quote: "Honestly feels like the coziest chai spot around. Warm lights, earthy kulhad chai, and zero rush when you sit with friends."
  },
  {
    name: "[Guest Name 2]",
    role: "Weekend Foodie",
    rating: 5,
    quote: "Stopped by for a quick Aloo Paratha and ended up staying two hours for Chole Bhature and another round of adrak chai."
  },
  {
    name: "[Guest Name 3]",
    role: "Evening Hangout",
    rating: 5,
    quote: "Love the mix of desi dhaba warmth and clean café vibes. Hot momos with spicy chutney hit the spot every single time."
  }
];

/* Fallback image if any external CDN photo fails to load offline */
const FALLBACK_IMG = "assets/hero-chai.jpg";

/* =========================================================
   RENDER FUNCTIONS
   ========================================================= */
const menuGrid = document.getElementById("menuGrid");
const toggleFullMenuBtn = document.getElementById("toggleFullMenuBtn");
let currentFilter = "all";
let showingAll = false;
const INITIAL_VISIBLE_COUNT = 9;

function createMenuCard(item) {
  const badgeHTML = item.badge
    ? `<span class="menu-badge">${item.badge}</span>`
    : "";

  return `
    <article class="menu-card">
      <div class="menu-card-img">
        ${badgeHTML}
        <img
          src="${item.image}"
          alt="${item.name} at Musafir Cafe"
          loading="lazy"
          onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"
        />
      </div>
      <div class="menu-card-body">
        <div class="menu-card-top">
          <h3 class="menu-card-title">${item.name}</h3>
          <span class="menu-price">${item.price}</span>
        </div>
        <p class="menu-card-desc">${item.description}</p>
        <span class="menu-card-cat">${item.categoryLabel}</span>
      </div>
    </article>
  `;
}

function renderMenu(filter = "all", animate = false) {
  if (!menuGrid) return;

  const filtered = filter === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === filter);

  const shouldSlice = filter === "all" && !showingAll && filtered.length > INITIAL_VISIBLE_COUNT;
  const visibleItems = shouldSlice ? filtered.slice(0, INITIAL_VISIBLE_COUNT) : filtered;

  const applyDOM = () => {
    menuGrid.innerHTML = visibleItems.map(createMenuCard).join("");
    if (toggleFullMenuBtn) {
      if (filter === "all") {
        toggleFullMenuBtn.style.display = "inline-flex";
        toggleFullMenuBtn.textContent = showingAll
          ? "Show Less"
          : `View Full Menu (${MENU_ITEMS.length} Items)`;
      } else {
        toggleFullMenuBtn.style.display = "none";
      }
    }
  };

  if (animate) {
    menuGrid.classList.add("is-switching");
    setTimeout(() => {
      applyDOM();
      menuGrid.classList.remove("is-switching");
    }, 180);
  } else {
    applyDOM();
  }
}

function renderSpecials() {
  const grid = document.getElementById("specialsGrid");
  if (!grid) return;

  grid.innerHTML = SPECIALS.map(
    (item) => `
      <article class="special-card reveal">
        <div class="special-img">
          <span class="special-ribbon">${item.badge}</span>
          <img
            src="${item.image}"
            alt="${item.title} — Musafir Special"
            loading="lazy"
            onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"
          />
        </div>
        <div class="special-body">
          <h3 class="special-title">${item.title}</h3>
          <p class="special-desc">${item.description}</p>
          <div class="special-footer">
            <span class="special-price">${item.price}</span>
            <span class="special-tag">${item.note}</span>
          </div>
        </div>
      </article>
    `
  ).join("");
}

function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  if (!grid) return;

  grid.innerHTML = REVIEWS.map((r) => {
    const stars = "★".repeat(r.rating) + "☆".repeat(Math.max(0, 5 - r.rating));
    const initial = r.name.replace(/[\[\]]/g, "").trim().charAt(0).toUpperCase() || "M";
    return `
      <article class="review-card reveal">
        <span class="review-quote-mark" aria-hidden="true">“</span>
        <div class="review-stars" aria-label="${r.rating} out of 5 stars">${stars}</div>
        <p class="review-text">“${r.quote}”</p>
        <div class="review-author">
          <div class="review-avatar" aria-hidden="true">${initial}</div>
          <div>
            <strong>${r.name}</strong>
            <span>${r.role}</span>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* =========================================================
   MENU FILTERS & "VIEW FULL MENU"
   ========================================================= */
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    currentFilter = btn.dataset.filter;
    renderMenu(currentFilter, true);
  });
});

if (toggleFullMenuBtn) {
  toggleFullMenuBtn.addEventListener("click", () => {
    showingAll = !showingAll;
    renderMenu(currentFilter, true);
    if (!showingAll) {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    }
  });
}

/* =========================================================
   NAVIGATION: SCROLL STATE, MOBILE DRAWER & ACTIVE LINK
   ========================================================= */
const siteHeader = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggle");
const mobileMenu = document.getElementById("mobileMenu");
const backToTop = document.getElementById("backToTop");

function handleScroll() {
  const y = window.scrollY;
  siteHeader?.classList.toggle("is-scrolled", y > 24);
  backToTop?.classList.toggle("is-visible", y > 520);
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

if (navToggle && mobileMenu) {
  const setMenuOpen = (open) => {
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
  });
}

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* Active nav highlight on scroll */
const navAnchors = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

sections.forEach((sec) => sectionObserver.observe(sec));

/* =========================================================
   GALLERY LIGHTBOX
   ========================================================= */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

function openLightbox(src, alt, caption) {
  if (!lightbox || !lightboxImg || !lightboxCaption) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxCaption.textContent = caption || alt;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    if (!img) return;
    openLightbox(img.src, img.alt, item.dataset.caption);
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

/* =========================================================
   SCROLL REVEAL ANIMATION
   ========================================================= */
function initRevealObserver() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* =========================================================
   INIT
   ========================================================= */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

renderMenu("all", false);
renderSpecials();
renderReviews();
initRevealObserver();
