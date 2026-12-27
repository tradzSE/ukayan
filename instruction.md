# THRIFTVILLE — COMPLETE WEBSITE DEVELOPMENT PROMPT

## 1. PROJECT OVERVIEW

Build a complete, production-ready e-commerce website named **ThriftVille**, an independent online thrift clothing store specializing in curated secondhand clothing, sportswear, streetwear, vintage pieces, and everyday fashion.

ThriftVille will sell its own inventory exclusively. The website must allow customers to browse products, view detailed product photography, select available sizes and conditions, add products to their shopping cart, save favorites, and complete purchases through a proper checkout process.

This is not a marketplace. There will only be one store owner/administrator managing the inventory and orders.

### Primary objective

Create an online clothing store that looks and feels like a professionally designed independent fashion brand.

The website should take visual inspiration from:

- Nike — product presentation and clean shopping experience.
- Highminds — minimalist streetwear branding.
- Uniqlo — organized product catalog and navigation.
- Represent — premium editorial fashion presentation.

IMPORTANT: Use these brands as design references only. Do not copy their logos, layouts, branding, or proprietary design elements.

---

# 2. DESIGN SYSTEM AND VISUAL IDENTITY

## Overall aesthetic

The website must follow a strict minimalist black-and-white design system.

Color palette:
- Primary: Pure Black (#000000)
- Secondary: Pure White (#FFFFFF)
- Neutral: Light Gray (#F5F5F5)
- Borders: Soft Gray (#E5E5E5)
- Secondary text: Dark Gray (#777777)

Do not introduce unnecessary accent colors, gradients, colorful backgrounds, glassmorphism, excessive shadows, or decorative elements.

The overall appearance should be:
- Minimalist.
- Premium.
- Editorial.
- Fashion-focused.
- Clean and spacious.
- Professional.
- Modern without looking futuristic.

The website must NOT look like a generic AI-generated Shopify template.

## Typography

Typography is extremely important.

Do not use the typical generic AI website font combinations without considering the brand identity.

Recommended font direction:

- Primary headings: Archivo
- Body and interface: Instrument Sans
- Optional editorial accent: Bodoni Moda

Use a maximum of two primary font families, with an optional restrained editorial accent.

Typography rules:
- Large, confident headlines.
- Clean navigation typography.
- Proper letter spacing.
- Consistent font weights.
- Carefully controlled text sizes.
- Strong visual hierarchy.
- Avoid excessive uppercase text.
- Avoid oversized typography everywhere.

Use typography to establish the brand's identity rather than relying on decorative graphics.

## Spacing and layout

Use a consistent spacing system.

- Generous whitespace.
- Consistent page margins.
- Aligned product grids.
- Proper section separation.
- Consistent image proportions.
- Clean responsive containers.

Avoid unnecessarily crowded sections.

---

# 3. WEBSITE STRUCTURE

Create the following pages:

1. Home
2. Shop / All Products
3. Product Details
4. Collections
5. Wishlist
6. Shopping Cart
7. Checkout
8. Order Confirmation
9. Order Tracking
10. About ThriftVille
11. Contact
12. Customer Account
13. Admin Dashboard

All pages must be connected through functional navigation.

## 4. HOMEPAGE DESIGN

The homepage should look like an actual fashion brand's website.

### A. Announcement bar

A slim announcement bar at the very top.

Example:
"CURATED FINDS. ONE PIECE AT A TIME."

This should be configurable through the admin dashboard.

### B. Navigation header

Create a clean navigation header.

Left:
- THRIFTVILLE wordmark.

Center:
- HOME
- SHOP
- COLLECTIONS
- ABOUT

Right:
- Search icon
- Account icon
- Wishlist icon
- Shopping bag icon with live cart count.

Requirements:
- Sticky navigation when scrolling.
- Subtle hover transitions.
- Mobile navigation drawer.
- Functional search.
- Cart count updates automatically.
- Clean typography.

### C. Hero section

Create a large editorial hero section.

Use actual clothing photography rather than abstract gradients or artificial decorative illustrations.

Design direction:
- Large full-width fashion image.
- Minimal text overlay.
- Strong editorial headline.
- One primary CTA.

Suggested content:

THRIFTVILLE

"GOOD CLOTHES DESERVE ANOTHER ROUND."

CURATED SECONDHAND. DISTINCTIVE FINDS.

[ EXPLORE COLLECTION ]

The hero image and text must be editable through the admin dashboard.

### D. Featured collections

Display selected collections in an editorial layout.

Possible collections:
- Sportswear
- Streetwear
- Vintage Finds
- Everyday Wear
- Graphic Tees

Each collection should have:
- Large image.
- Collection name.
- Short description.
- Browse collection link.

Use an asymmetric layout where appropriate, but maintain consistency.

### E. New arrivals

This is one of the most important homepage sections.

Display recently uploaded products.

Product cards should include:
- Main product image.
- Product name.
- Price in PHP (₱).
- Available size.
- Condition.
- Wishlist button.
- New arrival label when applicable.

Desktop: 4-column grid where space allows.

Tablet: 2–3 columns.

Mobile: 2-column grid.

Include a "VIEW ALL" link.

### F. Featured products

Allow the administrator to manually select products to feature.

Do not randomly populate this section.

### G. Editorial promotional section

Create one minimalist promotional section to reinforce the brand.

Example:

"NOT EVERYTHING NEW IS BETTER."

A curated collection of secondhand pieces worth wearing again.

[ DISCOVER THE COLLECTION ]

### H. Footer

Include:
- ThriftVille logo/wordmark.
- Shop links.
- About.
- Contact.
- Shipping information.
- Returns and refund policy.
- Privacy policy.
- Terms and conditions.
- Social media links.
- Copyright notice.

Keep the footer clean and minimal.

---

# 5. PRODUCT CATALOG

Build a fully functional shopping catalog.

## Product grid

Every product card must contain:

- Product photography.
- Product name.
- Current price.
- Original price, if applicable and verified.
- Product condition.
- Available size.
- Availability status.
- Wishlist toggle.

### Product hover interactions

This is an important design requirement.

When a customer hovers over a product card:

1. The main product image smoothly transitions to an alternative product image, if available.
2. A subtle image zoom may occur.
3. A quick-view or view-product affordance can appear.
4. Wishlist controls should remain accessible.
5. Product information should remain clean and readable.

Animation guidelines:
- Smooth transitions.
- Approximately 200–350ms.
- No excessive bouncing.
- No distracting animations.
- Avoid unnecessary motion on mobile devices.

When the pointer leaves, the image should smoothly return to its original state.

Use CSS transitions rather than unnecessarily heavy animation libraries.

## Catalog filtering

Implement working filters:

- Category.
- Clothing type.
- Brand.
- Size.
- Price range.
- Condition.
- Availability.

Sorting options:
- Newest arrivals.
- Price: Low to High.
- Price: High to Low.
- Featured.

Include:
- Search bar.
- Clear filters.
- Active filter indicators.
- Result count.
- Empty search state.

Filters must work together, not independently.

---

# 6. PRODUCT DETAILS PAGE

This page must have the quality of an established clothing retailer.

### Product image gallery

The left side should contain the product photography gallery.

Requirements:
- Large main image.
- Multiple thumbnail images.
- Clickable thumbnails.
- Selected thumbnail indicator.
- Smooth image transitions.
- Image zoom or lightbox.
- Mobile-friendly swipe navigation