# AL WAHEED STORES — Full E-Commerce Platform Build Brief

**Hand this entire document to Claude Code as your starting prompt.** It contains everything needed to build this project from scratch: brand identity, design system, data sources, technical architecture, and a phased build plan. This is a large, multi-day build — work through it phase by phase rather than attempting everything at once, and check in with the store owner at the end of each phase before moving to the next.

---

## 1. Project Context

You are building a complete, production-ready e-commerce website for **AL WAHEED STORES**, a beauty and personal care retailer based in Multan, Pakistan, with a physical store that has operated since 1969. This is a real business with a real, already-digitized product catalog of ~28,600 SKUs — this is not a demo or a placeholder project. Treat the data provided as final inventory, not sample data.

The owner currently runs the physical store using Aronium POS (desktop, no API, no live sync capability). This website is a **separate system** that will be updated periodically from the same source data, not live-synced to the POS. Build accordingly — there is no integration with Aronium to attempt.

---

## 2. Brand Identity

**Name:** AL WAHEED STORES
**Heritage:** Operating since 1969 — this is a multi-generational, trusted local business. Lean into heritage and trust, not "new startup" energy.
**Categories on physical signage:** Cosmetics, Haircare, Perfumes, Undergarments, Luggage

> **Scope note:** The digitized product data (see Section 4) covers only the beauty/personal-care side: Skincare, Face Makeup, Eye Makeup, Lips, Nails, Tools & Brushes, Bags & Organizers, Hair Care, Personal Care, Baby Care, Perfumes, K-Beauty, Hair Electronics, and Unilever products. Undergarments and Luggage are NOT yet digitized. Build the data model so these can be added as categories later, but do not fabricate placeholder products for them now.

**Logo description (logo file will be provided in the project folder):** Black background; white Arabic calligraphy reading the store's name, shaped into a droplet/teardrop silhouette; "Since 1969" in small curved text within the droplet; "AL WAHEED" below in a classic high-contrast serif wordmark; beneath that, the category list in uppercase letters separated by center-dots ("COSMETICS • HAIRCARE • PERFUMES • UNDERGARMENTS • LUGGAGE"); a small diamond/sparkle divider beneath. The droplet shape likely nods to perfume oil/attar — a meaningful category for this store.

**Brand voice:** Classy, warm, trustworthy, heritage-driven. Confident, not loud. Avoid generic "exciting deals!!" e-commerce copy — write like an established, respected local retailer, not a flash-sale startup.

---

## 3. Design System

Do not default to a generic AI-generated look (cream-and-terracotta, or dark-mode-with-one-bright-accent, or broadsheet-newspaper-style). The palette and signature elements below are derived specifically from this brand's actual logo — implement them as described.

### Color tokens

| Token | Hex | Usage |
|---|---|---|
| `--ink-black` | `#121212` | Header, footer, hero overlays, primary buttons — lifted from the logo background |
| `--ivory` | `#F8F4EC` | Main page background — warmer than white, avoids a sterile/clinical feel |
| `--gold` | `#C9A659` | Primary accent — dividers, hover states, heritage badges, icons; echoes the droplet/calligraphy mark |
| `--maroon` | `#7E2A3B` | Secondary accent — sale badges, urgent CTAs, wishlist/heart icons; the "lively" counterpoint to the gold |
| `--charcoal` | `#2A2422` | Body text — softer than pure black for long reading |
| `--white` | `#FFFFFF` | Card surfaces, product image backgrounds |

### Typography

- **Display (headings):** An elegant, high-contrast serif — Cormorant Garamond or Playfair Display. Echoes the classic serif used in the "AL WAHEED" wordmark.
- **Body/UI:** A clean, modern sans-serif — Inter or Manrope. Needs to stay highly legible at small sizes across a catalog this large.
- **Labels/eyebrows:** Same body face, uppercase, wide letter-spacing, **dot-separated** where listing multiple items (e.g. category tags) — this is a direct visual quote from the logo's own subtitle treatment ("COSMETICS • HAIRCARE • PERFUMES..."). Use this pattern deliberately throughout the site for breadcrumbs, category chips, and filter labels.

### Signature elements (use these; don't invent generic alternatives)

1. **Gold-foil hover glint** — product cards have a thin gold border/glow that appears on hover, evoking light catching foil/metal rather than a playful animation. Subtle, not bouncy.
2. **Dot-separated category labels** — as described above, reused everywhere category/brand metadata appears.
3. **Droplet motif** — a small, simple droplet shape (echoing the logo) used sparingly as a section divider or loading-state icon. Do not overuse — one well-placed signature beats decoration everywhere.

### Layout philosophy

The owner's explicit complaint about competitor sites (Ameena.pk, Naheed.pk): both feel dense, cluttered, and "messy," with categories and products jumbled together. Counter this directly:

- Clear, shallow navigation — categories should be reachable in one click, not buried in nested menus
- Generous white/ivory space; do not pack products edge-to-edge like a supermarket flyer
- Faceted search and filtering (by category, brand, price range) must be fast and obvious, front and center — not an afterthought
- Mobile-first: most traffic will be on phones; design and test mobile layouts first, then scale up

---

## 4. Product Data — Source of Truth

All product data has already been scraped, cleaned, deduplicated, and formatted. These Excel files are the seed data for the database. **Copy them into the project's `/data` or `/seed` folder before starting the import pipeline.**

### File list (filename, product count, sheet structure)

| File | Products | Structure |
|---|---|---|
| `ameena_skincare_aronium_MERGED.xlsx` | 4,706 | One sheet per brand (491 sheets) + `ALL PRODUCTS` combined sheet |
| `ameena_face_makeup_aronium_MERGED.xlsx` | 6,746 | One sheet per brand (533 sheets) + `ALL PRODUCTS` |
| `ameena_eye_makeup_aronium_MERGED.xlsx` | 2,870 | One sheet per brand (325 sheets) + `ALL PRODUCTS` |
| `ameena_lips_aronium_MERGED.xlsx` | 5,733 | One sheet per brand (326 sheets) + `ALL PRODUCTS` |
| `ameena_nails_aronium_MERGED.xlsx` | 1,734 | One sheet per brand (89 sheets) + `ALL PRODUCTS` |
| `ameena_tools_brushes_FINAL.xlsx` | 104 | Single sheet, category-based SKUs (BRSH-, SPNG-, etc.) |
| `ameena_bags_organizers_aronium_MERGED.xlsx` | 90 | One sheet per brand (4 sheets) + `ALL PRODUCTS` |
| `ameena_hair_care_aronium_MERGED.xlsx` | 3,132 | One sheet per brand (355 sheets) + `ALL PRODUCTS` |
| `ameena_personal_care_aronium_MERGED.xlsx` | 1,282 | One sheet per brand (248 sheets) + `ALL PRODUCTS` |
| `ameena_baby_care_aronium_MERGED.xlsx` | 83 | One sheet per brand (17 sheets) + `ALL PRODUCTS` |
| `ameena_perfumes_aronium_MERGED.xlsx` | 1,326 | One sheet per brand (276 sheets) + `ALL PRODUCTS` |
| `ameena_kbeauty_aronium_MERGED.xlsx` | 152 | One sheet per brand (29 sheets) + `ALL PRODUCTS` |
| `ameena_hair_electronics_aronium_MERGED.xlsx` | 424 | One sheet per brand (57 sheets) + `ALL PRODUCTS` |
| `ameena_unilever_FINAL.xlsx` | 238 | Single sheet, brand-based SKUs (price column intentionally blank — needs manual fill before going live) |

**Total: ~28,620 products.** For import purposes, use each file's `ALL PRODUCTS` sheet (or the single sheet, for the two files that don't have brand-split sheets) as the canonical source — the per-brand sheets are for the owner's manual review/editing convenience, not a second data source.

### Column schema (all files share this exact structure)

```
Name | ProductGroup | SKU | Barcode | MeasurementUnit | Cost | Markup | Price | Tax |
IsTaxInclusivePrice | IsPriceChangeAllowed | IsUsingDefaultQuantity | IsService | IsEnabled |
Description | Quantity | Supplier | ReorderPoint | PreferredQuantity | LowStockWarning | WarningQuantity
```

Map this to your relational schema as follows:
- `Name` → product name
- `ProductGroup` → brand (needs its own `Brand` table; many brands repeat across category files — e.g. Sadoer appears in Skincare, Face Makeup, and Hair Care — dedupe brands globally, not per-category)
- `SKU` → unique product identifier (already deduplicated and unique within each category; verify global uniqueness across all 14 files during import and resolve any collisions)
- `Price` / `Cost` / `Quantity` — as-is; many `Cost` and `Quantity` values are currently 0 (the owner fills these in manually) — handle 0 gracefully as "not yet set," not as a real free/zero-stock state
- `Description` — mostly blank currently; field exists for future use
- The source filename itself indicates the category (e.g. `ameena_skincare_aronium_MERGED.xlsx` → category "Skincare") — there is no explicit category column inside the sheets, so assign category at import time based on which file each row came from

### Product images

A separate set of browser-based tools was used to download one image per SKU, resized for web use, named exactly `{SKU}.jpg` (e.g. `BRSH-0001.jpg`, `SADO-0042.jpg`). These will be provided as ZIP files per category, organized into folders. Expect the image pipeline to look like:

```
/images
  /skincare/SADO-0001.jpg
  /face-makeup/GARN-0001.jpg
  /tools-brushes/BRSH-0001.jpg
  ... etc, one folder per category, filenames matching SKU exactly
```

Build the import pipeline to match each product's SKU to its corresponding image file by exact filename match. Not every SKU will have a downloaded image yet — handle missing images with a clean placeholder (using the gold droplet motif, not a broken-image icon).

> **Important:** These product photos are sourced from the original supplier website, not owned by AL WAHEED STORES. They are being used for internal catalog purposes. Flag this clearly to the owner in the admin panel (e.g., a small note on the image upload screen) and make it easy to replace any image with the owner's own photography later — don't hardcode the assumption that scraped images are permanent.

---

## 5. Business & Operational Details

- **Delivery area:** Multan only. Do not build national/international shipping logic — keep the checkout simple and reflect this clearly (e.g., "Currently delivering within Multan only").
- **Store address:** Saddar Bazaar, Multan Cantt
- **WhatsApp:** 03220789000 — feature prominently; many customers will prefer to order or ask questions via WhatsApp over a formal checkout
- **Social links:**
  - Instagram: https://www.instagram.com/alwaheedstores/
  - Facebook: https://www.facebook.com/AlwaheedStores
  - TikTok: https://www.tiktok.com/@alwaheedstores
- **Language:** English only — no Urdu UI needed
- **Payments:** No payment gateway exists yet. JazzCash and Easypaisa both require merchant account registration directly with those providers — that cannot be wired up inside this build. Build the order/checkout flow around:
  - **Cash on Delivery (COD)** as the default, working payment method
  - **"Order via WhatsApp"** as an alternative path from any product or cart, prefilling a WhatsApp message with the product/cart details
  - Architect the `Order` model with a `paymentMethod` and `paymentStatus` field so a real gateway (JazzCash/Easypaisa/bank transfer) can be added later without restructuring the schema

---

## 6. Functional Scope

### Storefront
- Homepage: hero section, shop-by-category chips, trending/bestseller grid, brand strip, trust signals (delivery area, COD, authenticity, WhatsApp ordering), editorial banner section
- Category pages: one per the 14 digitized categories, with brand and price filtering, sorting (price, name, newest)
- Search: fast, typo-tolerant search across product name and brand, must perform well against ~28,600 rows (use proper DB indexing / full-text search — do not load the full catalog client-side)
- Product detail page: images, name, brand, price, description (where available), stock status, quantity selector, add to cart, "order via WhatsApp" button
- Cart: persistent guest cart (localStorage-backed or session-backed — no forced account creation)
- Checkout: name, phone, address (within Multan), order notes, payment method selection (COD / WhatsApp), order confirmation page

### Customer accounts
Optional, lower priority. Guest checkout must work perfectly without an account. If time allows, add simple optional accounts for order history — do not block launch on this.

### Admin Panel (`/admin`, authenticated)
- Login (email/password is sufficient — this is a single-owner admin tool, not a multi-tenant SaaS)
- Product management: list, search, create, edit, delete; bulk edit price/stock; bulk import from Excel (reuse the same column schema from Section 4 so the owner can re-upload updated sheets later)
- Category & brand management
- Order management: view incoming orders, update status (pending → confirmed → delivered), see COD vs WhatsApp orders
- Dashboard: basic stats (orders today, low-stock products, etc.) — keep simple, don't over-engineer this

### Explicitly out of scope for v1
- Live sync with Aronium POS (not possible — no API exists)
- Real payment gateway integration (no merchant credentials yet)
- Multi-language UI
- Shipping outside Multan
- Undergarments/Luggage categories (no data yet)

---

## 7. Recommended Technical Stack

> **Deviation from this section — see `docs/README_HANDOFF.md` context and project memory:** the team building this chose **React (Vite) + Node/Express** instead of the Next.js recommendation below, keeping PostgreSQL + Prisma. The rest of this section is kept for historical/reference context on *why* Postgres/Prisma/Tailwind were chosen; treat the Next.js-specific parts as superseded.

- **Framework:** Next.js (App Router), TypeScript
- **Database:** PostgreSQL (run locally via Docker for development) — needed for proper indexing/full-text search at this catalog size; SQLite would struggle with comfortable full-text search across 28k+ rows with concurrent admin writes
- **ORM:** Prisma
- **Styling:** Tailwind CSS, configured with the design tokens from Section 3 as custom theme colors/fonts
- **Admin auth:** NextAuth.js (credentials provider is sufficient — single admin user to start)
- **Cart state:** Zustand or React Context, persisted to localStorage for guest sessions
- **Image handling:** Local filesystem storage under `/public/images/{category}/{sku}.jpg` for now; structure the image-serving logic so swapping to S3/Cloudinary later is a config change, not a rewrite
- **Search:** PostgreSQL full-text search (`tsvector`/`tsquery`) is sufficient at this scale — no need for Elasticsearch/Algolia for v1

---

## 8. Data Model (entities)

```
Category
  id, name, slug, description

Brand
  id, name, slug   (deduplicated globally across all 14 source files)

Product
  id, name, sku (unique), barcode, brand_id, category_id,
  cost, price, quantity, measurement_unit, description,
  is_enabled, supplier, reorder_point, created_at, updated_at

ProductImage
  id, product_id, file_path, is_primary

Order
  id, customer_name, phone, address, notes,
  payment_method (COD | WHATSAPP), payment_status,
  order_status (pending | confirmed | delivered | cancelled),
  total, created_at

OrderItem
  id, order_id, product_id, quantity, price_at_purchase

AdminUser
  id, email, password_hash
```

---

## 9. Build Phases

Work through these in order. Confirm with the owner at the end of each phase before continuing — do not attempt the entire build in one pass.

1. **Project scaffold** — Next.js + TypeScript + Tailwind set up, design tokens from Section 3 implemented in the Tailwind config and a basic style guide page, PostgreSQL + Prisma schema from Section 8 created and migrated
2. **Data import pipeline** — script to parse the Excel files from Section 4, dedupe brands globally, assign categories by source file, validate SKU uniqueness, and seed the database. Test against **one category only first** (recommend Tools & Brushes — smallest, already fully clean) before running the full import
3. **Storefront core** — homepage, category browsing, product detail pages, search — built and tested against the one test category from Phase 2
4. **Cart & checkout** — guest cart, checkout flow, COD + WhatsApp order paths, order confirmation
5. **Admin panel** — auth, product CRUD, bulk import/export, order management dashboard
6. **Full catalog import** — run the import pipeline against all 14 source files (~28,600 products) and the matched product images; verify performance of search/category pages at full scale
7. **Polish & QA** — responsive testing across mobile/tablet/desktop, empty states, error states, loading states, accessibility pass (keyboard navigation, focus states, alt text), performance check on the heaviest pages (search, large category pages)
8. **Local run handoff** — clear README with setup instructions, environment variables needed, how to run locally, and a clearly marked section of next steps for when the owner is ready to go live: choosing a host, registering for JazzCash/Easypaisa merchant accounts, and connecting a real domain

---

## 10. Non-Negotiables

- Do not claim or imply real payment processing exists anywhere in the UI — COD and WhatsApp ordering only, until real merchant credentials are integrated
- Do not load the full product catalog into the browser anywhere — paginate and query server-side at every scale-sensitive point
- Do not invent placeholder products for Undergarments/Luggage — leave those categories absent from the data model until real inventory exists, even if you scaffold the schema to support them later
- Do not over-decorate — one signature visual moment per page beats five competing animations; this brand's "class" comes from restraint, not maximalism
- Build mobile-first; verify every major screen on a narrow viewport before considering it done

---

## Definition of Done (v1)

A customer can browse all 14 categories, search and filter the full catalog, view detailed product pages with images, add items to a cart, and complete checkout via COD or WhatsApp — all running locally. The owner can log into `/admin`, manage products and stock, bulk-import an updated Excel sheet, and see/manage incoming orders. The codebase is clean enough to hand to a hosting provider and a payment gateway integration later without a rewrite.
