# REVO® — MOVE DIFFERENT.

Official website for the **concept** streetwear brand REVO®. Demo only: nothing is for sale, no payments, no personal data collected.
Stack: Vite · React 18 · React Router 6 · Tailwind CSS 3 · Framer Motion · lucide-react.

## Run locally
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Replace the product renders with real photos
Product images are generated SVG renders (`src/assets/products/Garments.jsx`, fill follows the selected colour).
To use real photos:

1. Drop files into `public/products/<slug>/`, e.g. `public/products/revo-zip-up-hoodie/front.jpg`.
2. In `src/data/products.js`, replace the entries of `images`:
   ```js
   images: ['/products/revo-zip-up-hoodie/front.jpg', '/products/revo-zip-up-hoodie/back.jpg'],
   ```
   (`{ render: 'front' }` = generated render, a string = real photo. You can mix them.)
3. Per-colour photos (optional): add `images` to a colour, they take priority:
   ```js
   colors: [{ name: 'Black', hex: '#080808', images: ['/products/revo-zip-up-hoodie/black-1.jpg', '/products/revo-zip-up-hoodie/black-2.jpg'] }]
   ```
Photos should be 4:5 (e.g. 1600×2000). Gallery, cards, cart, search and hover crossfade pick them up automatically.
The hero on the home page uses a transparent render; swap it for a cut-out PNG by editing `Hero` in `src/pages/Home.jsx` if desired.

## Deploy to Cloudflare Pages
- Framework preset: none / Vite
- Build command: `npm run build`
- Build output directory: `dist`
- `public/_redirects` (`/* /index.html 200`) is included so client-side routes work on refresh.

## Concept-brand rules built in
Announcement bar, `DEMO` badge on every price (`DemoBadge`), disabled checkout, forms that discard input, and localStorage holding only cart + wishlist (`revo-cart`, `revo-wishlist`).
