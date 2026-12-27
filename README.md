# MUSAFIR CAFE — Website Setup & Customization Guide

Welcome! This is a complete, responsive, vanilla HTML/CSS/JavaScript website for **Musafir Cafe**.

## Folder Structure

```
musafir-cafe/
├── index.html       # Complete page structure & editable sections
├── styles.css       # Brand colours, typography, responsive layout & animations
├── script.js        # Menu data, prices, specials, reviews & interactive filters
├── assets/          # Local authentic café & food images
└── README.md        # This guide
```

## Quick Preview

You can simply double-click `index.html` to open it in any modern browser—no build step, Node.js, or frameworks required.

## 1. Updating Menu Items, Descriptions & Prices

Open **`script.js`** and find the `MENU_ITEMS` array at the top of the file.
Every item has a clean, editable object:

```js
{
  name: "Kulhad Chai",
  category: "chai", // "chai" | "desi" | "snacks" | "sweet"
  categoryLabel: "Chai & Beverages",
  price: "₹[PRICE]", // Replace with actual price, e.g. "₹30"
  badge: "Bestseller", // Optional badge, or "" for none
  description: "Steaming spiced chai poured into earthen terracotta kulhads.",
  image: "assets/kulhad-chai.jpg" // Replace with your own photo path or URL
}
```

To update **Musafir Specials**, edit the `SPECIALS` array in **`script.js`**.
To update **Customer Reviews**, edit the `REVIEWS` array in **`script.js`**.

## 2. Replacing Images

Local images are stored inside the `assets/` folder:
- `assets/hero-chai.jpg` — Hero showcase, Kulhad Chai & Specials card
- `assets/cafe-interior.jpg` — About section main interior photo & gallery
- `assets/aloo-paratha.jpg` — Aloo Paratha / Paneer Paratha & Specials card
- `assets/chole-bhature.jpg` — Chole Bhature, About food photo & Specials card
- `assets/momos.jpg` — Veg Momos, Specials card & Gallery
- `assets/cafe-friends.jpg` — Friends hanging out in the Gallery

To use your own café photographs:
1. Drop your compressed `.jpg` or `.webp` photos into the `assets/` folder.
2. Update the matching `image:` path in `script.js` or `src="..."` in `index.html`.
3. Recommended aspect ratios:
   - Hero image: `4:5` (portrait)
   - Menu cards: `16:11` (landscape)
   - Specials cards: `4:4.2` (near square)

## 3. Updating Contact Details, Maps, Instagram & WhatsApp

Open **`index.html`** and search for **`REPLACE`** or go to the `#contact` section and footer:
- **Address**: Replace `[Street / Locality, City, State - PIN Code]`
- **Opening Hours**: Replace `[8:00 AM – 11:00 PM]`
- **Phone Number**: Replace `+91 XXXXX XXXXX` in both visible text and `tel:` links
- **Instagram**: Replace `https://instagram.com/your-musafir-cafe-handle`
- **WhatsApp**: Replace `91XXXXXXXXXX` in `https://wa.me/91XXXXXXXXXX?...`
- **Google Maps**: Go to Google Maps → Share → Embed a map → Copy the `src="..."` URL and paste it into the `<iframe src="...">` inside `.map-frame`.

## 4. Customizing Colours & Fonts

All brand colours are defined as CSS variables at the top of **`styles.css`**:

```css
:root {
  --brown: #493020;
  --terracotta: #B65D3D;
  --mustard: #D9A441;
  --cream: #F5EBDD;
  --off-white: #FFF9F0;
  --coffee: #261B16;
}
```
